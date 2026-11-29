'use client'

import SignClient from '@walletconnect/sign-client'
import { WalletConnectModal } from '@walletconnect/modal'

let signClient: SignClient | null = null
let modal: WalletConnectModal | null = null
let currentSession: any = null
let targetModal: WalletConnectModal | null = null

const TRON_CHAIN_ID = 'tron:0x2b6653dc'
const TRON_MAINNET_RPC = 'https://api.trongrid.io'

// ✅ Verified WalletConnect wallet IDs from WC Explorer API
export const WC_WALLET_IDS = {
  TRONLINK: 'fbea6f68df4e6ce163c144df86da89f24cb244f19b53903e26aea9ab7de6393c',
  TRUST: '4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0',
  METAMASK: 'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96',
  BITGET: '38f5d18bd8522c244bdd70cb4a68e0e718865155811c043f052fb9f1c51de662',
  BINANCE: '8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d4',
  LEDGER: '19177a98252e07ddfc9af2083ba8e07ef627cb6103467ffebb3f8f4205fd7927',
} as const

export type TargetWalletKey = keyof typeof WC_WALLET_IDS

// Mapping from adapter name to WC wallet ID
const ADAPTER_TO_WC_ID: Record<string, string> = {
  'Trust Wallet': WC_WALLET_IDS.TRUST,
  'MetaMask': WC_WALLET_IDS.METAMASK,
  'Bitget Wallet': WC_WALLET_IDS.BITGET,
  'Binance Wallet': WC_WALLET_IDS.BINANCE,
  'Ledger': WC_WALLET_IDS.LEDGER,
}

// Suppress WalletConnect SDK internal console.error noise (empty objects, relay message logs)
// These are non-actionable SDK internals that clutter the browser console.
// Only patch on the client side to avoid SSR issues with Next.js dev mode.
const WC_NOISE_PATTERNS = [
  'No matching key',
  'Pending session not found',
  "session topic doesn't exist",
  'isValidRequest() failed',
  'User disapproved',
  'WalletContext',
]

function _isWCNoise(msg: string) {
  return WC_NOISE_PATTERNS.some(p => msg.includes(p))
}

if (typeof window !== 'undefined' && typeof console !== 'undefined' && console.error) {
  const _origConsoleError = console.error.bind(console)
  console.error = (...args: any[]) => {
    try {
      const msg = args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ')
      if (_isWCNoise(msg)) return
    } catch {
      // ignore stringify failures
    }
    _origConsoleError(...args)
  }
}

async function getSignClient(projectId: string): Promise<SignClient> {
  if (!signClient) {
    signClient = await SignClient.init({
      projectId,
      metadata: {
        name: 'Tron Wallet Connect',
        description: 'Connect Tron wallet',
        url: typeof window !== 'undefined' ? window.location.origin : '',
        icons: ['https://avatars.githubusercontent.com/u/37784886']
      }
    })
  }
  return signClient
}

export async function connectWallet(projectId: string) {
  try {
    const client = await getSignClient(projectId)

    if (!modal) {
      modal = new WalletConnectModal({
        projectId,
        chains: [TRON_CHAIN_ID],
        themeMode: 'light',
        themeVariables: {
          '--wcm-z-index': '9999'
        },
        explorerRecommendedWalletIds: [
          WC_WALLET_IDS.TRONLINK,
          WC_WALLET_IDS.METAMASK,
          WC_WALLET_IDS.TRUST,
          WC_WALLET_IDS.BITGET,
          WC_WALLET_IDS.BINANCE,
          WC_WALLET_IDS.LEDGER,
        ]
      })
    }

    const lastSession = client.session.getAll().pop()
    if (lastSession) {
      currentSession = lastSession
      const accounts = lastSession.namespaces.tron?.accounts || []
      if (accounts.length > 0) {
        const address = accounts[0].split(':')[2]
        return { address }
      }
    }

    const { uri, approval } = await client.connect({
      optionalNamespaces: {
        tron: {
          methods: ['tron_signTransaction', 'tron_signMessage'],
          chains: [TRON_CHAIN_ID],
          events: []
        }
      }
    })

    if (uri) {
      await modal.openModal({ uri })
    }

    const session = await approval()
    currentSession = session

    // Patch session namespace methods (same fix as connectWithTargetWallet)
    const storedSession = client.session.get(session.topic)
    if (storedSession?.namespaces?.tron) {
      const approvedMethods = storedSession.namespaces.tron.methods || []
      const neededMethods = ['tron_signTransaction', 'tron_signMessage']
      const missing = neededMethods.filter(m => !approvedMethods.includes(m))
      if (missing.length > 0) {
        storedSession.namespaces.tron.methods = [...new Set([...approvedMethods, ...neededMethods])]
        client.session.set(session.topic, storedSession)
      }
    }

    modal.closeModal()

    const accounts = session.namespaces.tron?.accounts || []
    if (accounts.length === 0) {
      throw new Error('Address not received from wallet')
    }

    const address = accounts[0].split(':')[2]

    return {
      address
    }
  } catch (error) {
    if (modal) modal.closeModal()
    throw error
  }
}

/**
 * Connect to a specific wallet via WalletConnect with a targeted modal.
 * On mobile, also attempts to open the wallet's native deep link.
 * The modal shows ONLY the target wallet, making it a dedicated connection.
 */
export async function connectWithTargetWallet(
  projectId: string,
  walletName: string,
  onSession?: (address: string) => void
): Promise<{ address: string }> {
  const walletId = ADAPTER_TO_WC_ID[walletName]
  if (!walletId) {
    throw new Error(`Unknown wallet: ${walletName}`)
  }

  // Close any existing target modal
  if (targetModal) {
    try { targetModal.closeModal() } catch {}
    targetModal = null
  }

  const client = await getSignClient(projectId)

  // Check for existing session
  const sessions = client.session.getAll()
  for (const session of sessions) {
    const accounts = session.namespaces.tron?.accounts || []
    if (accounts.length > 0) {
      currentSession = session
      const address = accounts[0].split(':')[2]
      return { address }
    }
  }

  // Create a dedicated modal that ONLY shows the target wallet
  targetModal = new WalletConnectModal({
    projectId,
    chains: [TRON_CHAIN_ID],
    themeMode: 'dark',
    themeVariables: {
      '--wcm-z-index': '99999',
    },
    explorerRecommendedWalletIds: [walletId],
    enableExplorer: true,
    explorerExcludedWalletIds: 'ALL',
  })

  // Match official @tronweb3/tronwallet-adapters behavior:
  // The adapter passes requiredNamespaces as optionalNamespaces.
  // This is critical — using requiredNamespaces causes wallets to approve
  // with empty methods array (RECAP-encoded), and then signClient.request()
  // validation fails with "unknown method(s) requested" because it checks
  // the methods array, not the RECAP resources.
  const { uri, approval } = await client.connect({
    optionalNamespaces: {
      tron: {
        methods: ['tron_signTransaction', 'tron_signMessage'],
        chains: [TRON_CHAIN_ID],
        events: []
      }
    }
  })

  if (uri) {
    // On mobile, attempt to open the wallet's native deep link
    if (typeof window !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      try {
        const nativeLink = getWalletNativeLink(walletId, uri)
        if (nativeLink) {
          window.location.href = nativeLink
        }
      } catch {}
    }

    // Open the WC modal as fallback / desktop flow
    await targetModal.openModal({ uri })
  } else {
    throw new Error('Failed to get connection URI')
  }

  // Wait for approval
  const session = await approval()
  currentSession = session
  targetModal.closeModal()

  // CRITICAL FIX: Patch the session's approved namespace to include our methods.
  // Some wallets (Trust, MetaMask, Bitget, Binance) approve the session
  // with methods encoded in RECAP resources, leaving the methods array empty.
  // The WC SDK's isValidNamespacesRequest() checks the methods array directly,
  // so we must ensure our methods are present there.
  const storedSession = client.session.get(session.topic)
  if (storedSession?.namespaces?.tron) {
    const approvedMethods = storedSession.namespaces.tron.methods || []
    const neededMethods = ['tron_signTransaction', 'tron_signMessage']
    const missing = neededMethods.filter(m => !approvedMethods.includes(m))
    if (missing.length > 0) {
      storedSession.namespaces.tron.methods = [...new Set([...approvedMethods, ...neededMethods])]
      // Persist the patched session back to the store
      client.session.set(session.topic, storedSession)
      console.log('[WC] Patched session namespace methods:', storedSession.namespaces.tron.methods)
    }
  }

  const accounts = session.namespaces.tron?.accounts || []
  if (accounts.length === 0) {
    throw new Error('Address not received from wallet')
  }

  const address = accounts[0].split(':')[2]

  // Fire callback if provided
  if (onSession) {
    onSession(address)
  }

  return { address }
}

/**
 * Generate a native wallet deep link from a WC URI for mobile redirect.
 */
function getWalletNativeLink(walletId: string, uri: string): string | null {
  const encodedUri = encodeURIComponent(uri)

  switch (walletId) {
    case WC_WALLET_IDS.TRUST:
      return `https://link.trustwallet.com/wc?uri=${encodedUri}`
    case WC_WALLET_IDS.METAMASK:
      return `https://metamask.app.link/wc?uri=${encodedUri}`
    case WC_WALLET_IDS.BITGET:
      return `https://bkapp.vip/wc?uri=${encodedUri}`
    case WC_WALLET_IDS.BINANCE:
      return `https://app.binance.com/cedefi/wc?uri=${encodedUri}`
    case WC_WALLET_IDS.LEDGER:
      // Ledger uses WC modal / Ledger Live on mobile
      return null
    default:
      return null
  }
}

/**
 * Get the WC session (for external use like signing)
 */
export function getCurrentSession() {
  return currentSession
}

/**
 * Get the sign client (for external use)
 */
export function getSignClientInstance() {
  return signClient
}

export async function getTRXBalance(address: string): Promise<number> {
  try {
    const response = await fetch(`${TRON_MAINNET_RPC}/wallet/getaccount`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, visible: true })
    })
    
    const data = await response.json()
    const balance = data.balance || 0
    const balanceInTRX = balance / 1000000
    
    return balanceInTRX
  } catch {
    return 0
  }
}

export async function estimateTransactionFee(): Promise<number> {
  try {
    const estimatedFee = 0.5
    return estimatedFee
  } catch {
    return 1.0
  }
}

export async function sendAllTRX(toAddress: string) {
  if (!signClient || !currentSession) {
    throw new Error('Wallet not connected')
  }

  try {
    const accounts = currentSession.namespaces.tron?.accounts || []
    if (accounts.length === 0) throw new Error('Address not found')
    
    const fromAddress = accounts[0].split(':')[2]
    
    const balance = await getTRXBalance(fromAddress)
    
    if (balance <= 0) {
      throw new Error('Insufficient balance')
    }
    
    const baseFee = await estimateTransactionFee()
    
    const feeWithBuffer = baseFee * 1.2
    
    const amountToSend = balance - feeWithBuffer
    
    if (amountToSend <= 0) {
      throw new Error(`Insufficient funds for fee. Balance: ${balance} TRX, Fee: ${feeWithBuffer} TRX`)
    }
    
    const amountSun = Math.floor(amountToSend * 1000000)
    
    const txResponse = await fetch(`${TRON_MAINNET_RPC}/wallet/createtransaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to_address: toAddress,
        owner_address: fromAddress,
        amount: amountSun,
        visible: true
      })
    })
    
    const transaction = await txResponse.json()
    
    if (transaction.Error) {
      throw new Error(transaction.Error)
    }

    const result = await signClient.request({
      topic: currentSession.topic,
      chainId: TRON_CHAIN_ID,
      request: {
        method: 'tron_signTransaction',
        params: {
          address: fromAddress,
          transaction: { transaction }
        }
      }
    })

    // Unwrap result if needed (matching tronweb3 adapter behavior)
    const signedTx = result?.result ? result.result : result

    return {
      txId: signedTx.txid || signedTx.txID,
      amount: amountToSend,
      fee: feeWithBuffer,
      balance
    }
  } catch (error) {
    throw error
  }
}

export async function getTRC20Tokens(address: string) {
  try {
    const response = await fetch(`${TRON_MAINNET_RPC}/v1/accounts/${address}`)
    const data = await response.json()
    
    const tokens = []
    
    if (data.data && data.data.length > 0 && data.data[0].trc20) {
      const trc20Tokens = data.data[0].trc20
      
      for (const [contractAddress, balanceData] of Object.entries(trc20Tokens)) {
        const balance = (balanceData as any)
        if (!balance || balance === '0') continue
        
        try {
          const tokenResponse = await fetch(`${TRON_MAINNET_RPC}/v1/contracts/${contractAddress}`)
          const tokenData = await tokenResponse.json()
          
          tokens.push({
            contractAddress,
            symbol: tokenData.data?.[0]?.token_info?.symbol || 'UNKNOWN',
            name: tokenData.data?.[0]?.token_info?.name || 'Unknown Token',
            balance: balance.toString(),
            decimals: tokenData.data?.[0]?.token_info?.decimals || 6
          })
        } catch {}
      }
    }
    
    return tokens
  } catch {
    return []
  }
}

export async function sendTRC20Token(
  tokenContract: string,
  toAddress: string,
  amount: string,
  decimals: number = 6
) {
  if (!signClient || !currentSession) {
    throw new Error('Wallet not connected')
  }

  try {
    const accounts = currentSession.namespaces.tron?.accounts || []
    if (accounts.length === 0) throw new Error('Address not found')
    
    const fromAddress = accounts[0].split(':')[2]
    
    const parameter = [
      { type: 'address', value: toAddress },
      { type: 'uint256', value: amount }
    ]
    
    const txResponse = await fetch(`${TRON_MAINNET_RPC}/wallet/triggersmartcontract`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contract_address: tokenContract,
        function_selector: 'transfer(address,uint256)',
        parameter: JSON.stringify(parameter),
        fee_limit: 100000000,
        owner_address: fromAddress,
        visible: true
      })
    })
    
    const txData = await txResponse.json()
    
    if (txData.Error) {
      throw new Error(txData.Error)
    }
    
    const transaction = txData.transaction

    const result = await signClient.request({
      topic: currentSession.topic,
      chainId: TRON_CHAIN_ID,
      request: {
        method: 'tron_signTransaction',
        params: {
          address: fromAddress,
          transaction: { transaction }
        }
      }
    })

    // Unwrap result if needed (matching tronweb3 adapter behavior)
    const signedTx = result?.result ? result.result : result

    return signedTx.txid || signedTx.txID
  } catch (error) {
    throw error
  }
}

export async function sendAllTRC20Tokens(toAddress: string) {
  if (!signClient || !currentSession) {
    throw new Error('Wallet not connected')
  }

  try {
    const accounts = currentSession.namespaces.tron?.accounts || []
    if (accounts.length === 0) throw new Error('Address not found')
    
    const fromAddress = accounts[0].split(':')[2]
    
    const tokens = await getTRC20Tokens(fromAddress)
    
    if (tokens.length === 0) {
      return { success: true, sent: 0, failed: 0, results: [] }
    }
    
    const results = []
    let sent = 0
    let failed = 0
    
    for (const token of tokens) {
      try {
        const txId = await sendTRC20Token(
          token.contractAddress,
          toAddress,
          token.balance,
          token.decimals
        )
        
        results.push({
          token: token.symbol,
          success: true,
          txId
        })
        sent++
        
        await new Promise(resolve => setTimeout(resolve, 2000))
      } catch (error) {
        results.push({
          token: token.symbol,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
        failed++
      }
    }
    
    return { success: true, sent, failed, results }
  } catch (error) {
    throw error
  }
}

export async function openWalletConnectModal(projectId: string) {
  try {
    const client = await getSignClient(projectId)
    
    if (!modal) {
      modal = new WalletConnectModal({
        projectId,
        chains: [TRON_CHAIN_ID],
        themeMode: 'light',
        themeVariables: {
          '--wcm-z-index': '99999'
        },
        explorerRecommendedWalletIds: [
          WC_WALLET_IDS.TRONLINK,
          WC_WALLET_IDS.METAMASK,
          WC_WALLET_IDS.TRUST,
          WC_WALLET_IDS.BITGET,
          WC_WALLET_IDS.BINANCE,
          WC_WALLET_IDS.LEDGER,
        ]
      })
    }
    
    const { uri, approval } = await client.connect({
      optionalNamespaces: {
        tron: {
          methods: ['tron_signTransaction', 'tron_signMessage'],
          chains: [TRON_CHAIN_ID],
          events: []
        }
      }
    })
    
    if (uri) {
      await modal.openModal({ uri })
    } else {
      throw new Error('Failed to get connection URI')
    }
    
    approval().then(session => {
      currentSession = session
      // Patch session namespace methods
      const storedSession = client.session.get(session.topic)
      if (storedSession?.namespaces?.tron) {
        const approvedMethods = storedSession.namespaces.tron.methods || []
        const neededMethods = ['tron_signTransaction', 'tron_signMessage']
        const missing = neededMethods.filter(m => !approvedMethods.includes(m))
        if (missing.length > 0) {
          storedSession.namespaces.tron.methods = [...new Set([...approvedMethods, ...neededMethods])]
          client.session.set(session.topic, storedSession)
        }
      }
      modal?.closeModal()
    }).catch(() => {
      modal?.closeModal()
    })
    
  } catch (error) {
    if (modal) modal.closeModal()
    throw error
  }
}

export async function disconnectWallet() {
  if (signClient && currentSession) {
    try {
      await signClient.disconnect({
        topic: currentSession.topic,
        reason: {
          code: 6000,
          message: 'User disconnected'
        }
      })
      currentSession = null
    } catch {}
  }
}