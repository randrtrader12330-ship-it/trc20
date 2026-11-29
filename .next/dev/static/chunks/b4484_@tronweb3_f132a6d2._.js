(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletConnectionError",
    ()=>WalletConnectionError,
    "WalletDisconnectedError",
    ()=>WalletDisconnectedError,
    "WalletDisconnectionError",
    ()=>WalletDisconnectionError,
    "WalletError",
    ()=>WalletError,
    "WalletGetNetworkError",
    ()=>WalletGetNetworkError,
    "WalletNotFoundError",
    ()=>WalletNotFoundError,
    "WalletNotSelectedError",
    ()=>WalletNotSelectedError,
    "WalletSignMessageError",
    ()=>WalletSignMessageError,
    "WalletSignTransactionError",
    ()=>WalletSignTransactionError,
    "WalletSwitchChainError",
    ()=>WalletSwitchChainError,
    "WalletWalletLoadError",
    ()=>WalletWalletLoadError,
    "WalletWindowClosedError",
    ()=>WalletWindowClosedError
]);
class WalletError extends Error {
    constructor(message, error){
        super(message);
        this.error = error;
    }
}
class WalletNotFoundError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletNotFoundError';
        this.message = 'The wallet is not found.';
    }
}
class WalletNotSelectedError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletNotSelectedError';
        this.message = 'No wallet is selected. Please select a wallet.';
    }
}
class WalletDisconnectedError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletDisconnectedError';
        this.message = 'The wallet is disconnected. Please connect first.';
    }
}
class WalletConnectionError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletConnectionError';
    }
}
class WalletDisconnectionError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletDisconnectionError';
    }
}
class WalletSignMessageError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletSignMessageError';
    }
}
class WalletSignTransactionError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletSignTransactionError';
    }
}
class WalletWalletLoadError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletWalletLoadError';
    }
}
class WalletWindowClosedError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletWindowClosedError';
        this.message = 'The QR window is closed.';
    }
}
class WalletSwitchChainError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletSwitchChainError';
    }
}
class WalletGetNetworkError extends WalletError {
    constructor(){
        super(...arguments);
        this.name = 'WalletGetNetworkError';
    }
} //# sourceMappingURL=errors.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/adapter.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Adapter",
    ()=>Adapter,
    "AdapterState",
    ()=>AdapterState,
    "WalletReadyState",
    ()=>WalletReadyState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$eventemitter3$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/eventemitter3/index.js [app-client] (ecmascript)");
;
;
var WalletReadyState;
(function(WalletReadyState) {
    /**
     * Adapter will start to check if wallet exists after adapter instance is created.
     */ WalletReadyState["Loading"] = "Loading";
    /**
     * When checking ends and wallet is not found, readyState will be NotFound.
     */ WalletReadyState["NotFound"] = "NotFound";
    /**
     * When checking ends and wallet is found, readyState will be Found.
     */ WalletReadyState["Found"] = "Found";
})(WalletReadyState || (WalletReadyState = {}));
var AdapterState;
(function(AdapterState) {
    /**
     * If adapter is checking the wallet, the state is Loading.
     */ AdapterState["Loading"] = "Loading";
    /**
     * If wallet is not installed, the state is NotFound.
     */ AdapterState["NotFound"] = "NotFound";
    /**
     * If wallet is installed but is not connected to current Dapp, the state is Disconnected.
     */ AdapterState["Disconnect"] = "Disconnected";
    /**
     * Wallet is connected to current Dapp.
     */ AdapterState["Connected"] = "Connected";
})(AdapterState || (AdapterState = {}));
class Adapter extends __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$eventemitter3$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] {
    get connected() {
        return this.state === AdapterState.Connected;
    }
    /**
     * Some wallets such as TronLink don't support disconnect() method.
     */ disconnect() {
        console.info("The current adapter doesn't support disconnect by DApp.");
        return Promise.resolve();
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    multiSign(...args) {
        return Promise.reject("The current wallet doesn't support multiSign.");
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    switchChain(_chainId) {
        return Promise.reject("The current wallet doesn't support switch chain.");
    }
} //# sourceMappingURL=adapter.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * check simply if current environment is browser or not
 * @returns boolean
 */ __turbopack_context__.s([
    "checkAdapterState",
    ()=>checkAdapterState,
    "isInBrowser",
    ()=>isInBrowser,
    "isInMobileBrowser",
    ()=>isInMobileBrowser
]);
function isInBrowser() {
    return typeof window !== 'undefined' && typeof document !== 'undefined' && typeof navigator !== 'undefined';
}
function checkAdapterState(check) {
    if (!isInBrowser()) return;
    const disposers = [];
    function dispose() {
        for (const dispose of disposers){
            dispose();
        }
    }
    function checkAndDispose() {
        if (check()) {
            dispose();
        }
    }
    const interval = setInterval(checkAndDispose, 500);
    disposers.push(()=>clearInterval(interval));
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkAndDispose, {
            once: true
        });
        disposers.push(()=>document.removeEventListener('DOMContentLoaded', checkAndDispose));
    }
    if (document.readyState !== 'complete') {
        window.addEventListener('load', checkAndDispose, {
            once: true
        });
        disposers.push(()=>window.removeEventListener('load', checkAndDispose));
    }
    checkAndDispose();
    // stop all task after 1min
    setTimeout(dispose, 60 * 1000);
}
function isInMobileBrowser() {
    return typeof navigator !== 'undefined' && navigator.userAgent.match(/Android|webOS|iPhone|iPad|iPod|BlackBerry|Windows Phone/i);
} //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/types.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChainNetwork",
    ()=>ChainNetwork,
    "NetworkType",
    ()=>NetworkType,
    "TIP6963AnnounceProviderEventName",
    ()=>TIP6963AnnounceProviderEventName,
    "TIP6963RequestProviderEventName",
    ()=>TIP6963RequestProviderEventName
]);
var NetworkType;
(function(NetworkType) {
    NetworkType["Mainnet"] = "Mainnet";
    NetworkType["Shasta"] = "Shasta";
    NetworkType["Nile"] = "Nile";
    /**
     * When use custom node
     */ NetworkType["Unknown"] = "Unknown";
})(NetworkType || (NetworkType = {}));
var ChainNetwork;
(function(ChainNetwork) {
    ChainNetwork["Mainnet"] = "Mainnet";
    ChainNetwork["Shasta"] = "Shasta";
    ChainNetwork["Nile"] = "Nile";
})(ChainNetwork || (ChainNetwork = {}));
const TIP6963AnnounceProviderEventName = 'TIP6963:announceProvider';
const TIP6963RequestProviderEventName = 'TIP6963:requestProvider'; //# sourceMappingURL=types.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isInTronLinkApp",
    ()=>isInTronLinkApp,
    "openTronLink",
    ()=>openTronLink,
    "supportTron",
    ()=>supportTron,
    "supportTronLink",
    ()=>supportTronLink,
    "waitTronwebReady",
    ()=>waitTronwebReady
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
function supportTron() {
    return !!(window.tron && window.tron.isTronLink);
}
function supportTronLink() {
    return !!(supportTron() || window.tronLink || window.tronWeb);
}
function isInTronLinkApp() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])() && typeof window.iTron !== 'undefined';
}
function openTronLink({ dappIcon, dappName } = {
    dappIcon: '',
    dappName: ''
}) {
    if (!supportTronLink() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && !isInTronLinkApp()) {
        let defaultDappName = '', defaultDappIcon = '';
        try {
            defaultDappName = document.title;
            const link = document.querySelector('link[rel*="icon"]');
            if (link) {
                defaultDappIcon = new URL(link.getAttribute('href') || '', location.href).toString();
            }
        } catch (e) {
        // console.error(e);
        }
        const { origin, pathname, search, hash } = window.location;
        const url = origin + pathname + search + (hash.includes('?') ? hash : `${hash}?_=1`);
        const params = {
            action: 'open',
            actionId: Date.now() + '',
            callbackUrl: 'http://someurl.com',
            dappIcon: dappIcon || defaultDappIcon,
            dappName: dappName || defaultDappName,
            url,
            protocol: 'TronLink',
            version: '1.0',
            chainId: '0x2b6653dc'
        };
        window.location.href = `tronlinkoutside://pull.activity?param=${encodeURIComponent(JSON.stringify(params))}`;
        return true;
    }
    return false;
}
function waitTronwebReady(tronObj) {
    return __awaiter(this, void 0, void 0, function*() {
        return new Promise((resolve, reject)=>{
            const interval = setInterval(()=>{
                if (tronObj.tronWeb) {
                    clearInterval(interval);
                    clearTimeout(timeout);
                    resolve();
                }
            }, 50);
            const timeout = setTimeout(()=>{
                clearInterval(interval);
                reject('`window.tron.tronweb` is not ready.');
            }, 2000);
        });
    });
} //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/adapter.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TronLinkAdapter",
    ()=>TronLinkAdapter,
    "TronLinkAdapterName",
    ()=>TronLinkAdapterName,
    "chainIdNetworkMap",
    ()=>chainIdNetworkMap,
    "getNetworkInfoByTronWeb",
    ()=>getNetworkInfoByTronWeb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/adapter.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/types.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/utils.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
;
const chainIdNetworkMap = {
    '0x2b6653dc': __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NetworkType"].Mainnet,
    '0x94a9059e': __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NetworkType"].Shasta,
    '0xcd8690dc': __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NetworkType"].Nile
};
function getNetworkInfoByTronWeb(tronWeb) {
    return __awaiter(this, void 0, void 0, function*() {
        var _a, _b, _c;
        const { blockID = '' } = yield tronWeb.trx.getBlockByNumber(0);
        const chainId = `0x${blockID.slice(-8)}`;
        return {
            networkType: chainIdNetworkMap[chainId] || __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NetworkType"].Unknown,
            chainId,
            fullNode: ((_a = tronWeb.fullNode) === null || _a === void 0 ? void 0 : _a.host) || '',
            solidityNode: ((_b = tronWeb.solidityNode) === null || _b === void 0 ? void 0 : _b.host) || '',
            eventServer: ((_c = tronWeb.eventServer) === null || _c === void 0 ? void 0 : _c.host) || ''
        };
    });
}
const TronLinkAdapterName = 'TronLink';
class TronLinkAdapter extends __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Adapter"] {
    // record if first connect event has emitted or not
    constructor(config = {}){
        super();
        this.name = TronLinkAdapterName;
        this.url = 'https://www.tronlink.org/';
        this.icon = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF0AAABdCAYAAADHcWrDAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAUGVYSWZNTQAqAAAACAACARIAAwAAAAEAAQAAh2kABAAAAAEAAAAmAAAAAAADoAEAAwAAAAEAAQAAoAIABAAAAAEAAABdoAMABAAAAAEAAABdAAAAAMkTBfIAAAFZaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJYTVAgQ29yZSA2LjAuMCI+CiAgIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIj4KICAgICAgICAgPHRpZmY6T3JpZW50YXRpb24+MTwvdGlmZjpPcmllbnRhdGlvbj4KICAgICAgPC9yZGY6RGVzY3JpcHRpb24+CiAgIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+Chle4QcAABZhSURBVHgB7V0JlBTVuf6runtWllkA2QeYQQRBZHNFxZjw4jFqMEFxCWIS1yOaTeJ76nk5Lyc5CUZNfCoa0BgUxRh3QD2CJs8lELaIgOCw78sszN4z0131vu/W1NDTfbtneqa7Zx5v/nN6prrq1q2q77//ev9bbUgcNHjm/sya7PIiIxA43TCNUbYEcw3bsOLo4v98U9sWAxSwbbvYI7LDCDZ+dezl847G82BGWxrnzVl/nmF5bhCxviG2FBoen0+Ep9ptOf0UbOPAZlsNhOCYmOYawzaXirfynZLnpla19sAxQc+5ac14jyf9IbHsqw1vute2GoF78P8x2Bo4DVMME2OQqAQDW8W2flv64oQXMCijjsiooOfP3jAXvf0SHfa2A/XsUnXc/ScGAgAfqgfgB18zGqvvKVk69ZCudSTot63z5fvNRw0z7W7bCpB9uvO698VAwPBmAraGzXbQuq5sycSt4U3NljtsA4D/wfBk3I2TugFvCU6bv9mBOigJ71jTY7zd++Z1heEntgA976b1P8YIv9MO+NGuW52EgxXPdzsIlexJK/Ra5uK+d23pEXpuM+h9blo30TS9/6WMZTfgoRi1e5uD1/BmXGBV1j0Y2okD+i9smGDjV2L6smF9Q493b3cQATXiTc/c3BvXjXO7UqD32bn2Itv0TlcN3CPd/xODAAax4UnP8pjmvW6HCnTbNm+B4sd2tx53gUnkfw5mW6wZUOED2K+ZM2djDoLLy+wgAp9uSg4CarRn5Ikpl/ICpinWGfBvBnXr8uTg3dwrIlfkbS5yQLdkPNxEBEndqqUZoGRsqCDTHK1At2yZZnd7LMmAuUWfDsZ236LLV6SbGPXZ3aO8BT7J/OLx98iBSre79UoyUW7RN3Jh/O4ERy2OdH9JNgLdoCcbYU3/3aBrQEn2rm7Qk42wpn+vZl/cuzgTUtvgJMo8piEesNLE/8gZkri7PiVP6DDojUFb5s0YIIPz02TDzhr58oBf9hyrl9KqgGIEZq/ABEOY2UEFQTcjMIw6DHoAoO891iAPfHeg3HxpH4a6cryyUXYfrZdNe+tk055aMKJO9h5vUIyog0ScZASYQGackuM5+kN1GPR0nykrN1XIobIGGZiXpgDt19sn/Jx7ujNhgqhXjlU4jPhiby0YUdfEiHopg0TUNbKYxJUIgwmhU5o6DDo0hhw90Sjvb6yQWy7rqwWLbfrn+NTn/FEnGcHzdh7xyxeQCDKDqmlficOI+iZGeHGyxwNGnELi0GHQiTIBeWNNucz5Wl81YrXIh+3kOQNyfeozdXRPdTQIkThWEZAdh/1QTY5EbD9YB0Y0SFl1QBpOEUYkBPQ0WMm1xTVCgM4YnBkGb9u/0uC6jLhojMMI2gxKxI4j9UoaaCO2HfTLfjCinIwIOKrJC2ng+WRmV6eEgE59XFEblHfWnugQ6DqwCOYgeEb8XHLmSUYcLm+U4kNQTfsc1bTdZURNQBq7OCMSAjrB8gGcd9adkHuv7C9p3uQONzJiSJ809fnaWb0Ur+i6HgEjviIjqJrwISMOQCJO1ASFxykFtA+dLREJBX0zRt16+OqusdSN3GTtI9NdRlzWxAiqHkrEV4coDScl4kCpwwiqrs5gRMJAp7Ptr7fkzdXlnQK6jpmUuIK+aerzjfG9VRN6RXRvt0MiNkMayAxKBxlBFekywrURVJ2JpsSBjjvjQ77/rwp5YOZA6ZWF6u02Ui2YRXvQI9OUcUOz4O/7hA+dDEr3GTL8tHT1+eYElxGWHCxrVOqIqsllxEEyoi4owSaJSBQjEgo6b2oXItGPv6ySKybltBmzrHRTRgCIW5/ardTBqEEZws+4giwZOzRTRg7IkP5wL6lCkkEM8Hh9fi6f6DDCj8iZo9+RCETWYAYN90FISWWtJXRvGcSpOAI6Kh6JMPJnr38LtV9XCSt0E0AM82dNzZdn7x4ed29MFcx5fJd8AqZRaphS4P/cHl6lr88AI84a1sSIgRlyGgIuPnSqiM9GV5UGevM+RyJcRlTVtcIIE+PbDmzLrKufmHDQLSQb83p65ONfj1E+d7yAlFQG1IhnhEsJIDGNQBEPYMNlRB4YMRT6mnHBuIJMSESWnE5G9PaqDGe8121ve6pGMmIbYhSqJTKj+FC9shvVfqgm4KEkwusTjxHcluVPAui8eY6IBbcPk9lIgLWHqv2WzF24R175pEwyAbxuLIczgrqajCjomw5GQCKgms6EaiqCako1I2pw/4yiGSwqGwGvrvhIQI6W1W3zVPsTP9IJcn2jJV+Ht/D6/SO1gG3YVQs9nS49M6MbW7p7//7Cfnnm/WNCndsWnUkpozRQ31IiyIj8ng4jRkMixg/LBCOypLB/uvRFQi6FmkmofpB53bNkU81ZCTWk7qhmWmDNV9XK8FDkw6myNiB3PH1YnoI09I7i5VCX/27OUKXP579xWHkzrYFEMU5TjU7KBrOYzOesxv2QERlppmLEMKim0UOomhwb4TLi5Jnhd92x7z3hmcE58BTu8FO7J544KhkF0g386dX9Iy5wwRk9Zd6f98u1D++QxfeOUAYxohF2sJ8H4X7m9fDIgy8dVCOY0WQ8xBks4Mze1GnAXUqR72c+57Pt1WofJalPL68M65cuY5ptRCa8mQxIROIgYgxA8mSNv/16zCSMSnQtI7unSN14cb4Ku9XVmv4QuEr4vwveOyb/RKLskrG91IgObRO6PWVkDxXgrNxUqRJcBLK9xDO5GIv3QBdUuaHYWQOjR4O4DhH1uxsqlD1Z+kmpLENqYyPUISNbgkYpdg18vPeAnFDlF/vqFySOjWF34IN6oCXfsLtGzgVo4fStybny6NtHZO2OGvnub4vlT/eMgM7NCm/W/H3WRfmSA0N5x4LdSPMGlSvZfLCDG2QEmcC53VCJ4MQLwf5kK5aGolEmRKavKxFQTXRfx8FYD4N/TyPeVkraSOeD0J3KyfLCqDpJqdCbooH7eGu1mk8liO/CRTx7eJbyPkLbhW7TE+Fs1EdfVCKtG0xa1Mpr8v5NVyIwgCgRjvQG1dQjJXTF+hNKIuhlrYB0fL67Vo6CUXQTacTJpFAKBqVy0z7/gqSBzotRJxPQG6BiqDdDicfq4aFQfGncqG64TcOrM77uuUxqXQp1xKiXWcVkpQvc64X+1zICnKjCve/GPDGdBz4D1dJfwAgOJOb/jyH2AAvBNKuy5EjjgoQHR6E3yW26fq/8rKg5vA49fhj5jqn/sVUxhqLt6sxHbhki35sW28ffe7xebvnv3bIGxpC+fFciekkW/gSwBFelC8Ct7Kx0yc+2vyrq0zgh6XfLi76xpkyLyQAktqZh1DYEII8gjtpGyOY9i/bJH5bFfscBgyAyczqSVlRjXYkoxbQRVDE0upRkDqhD5Y3Wxi0NWFWXZKK//dEXVcpF011qxnm5CI8puA7xZvn1wSUH5BdLD6oR4x4L/0+jRpfzuql5qsaGOrerEp/JVYVJB50gMn+98vMKLR4XYy50BCJERpIu4RTlnTz85mH50bP7xI8INxoxqn3mzuFyx7/1k3qkHyjaXZ2SDjoBIJdfX3NCCwjz7tPP7q1m+kPB4jm0/os+OC63Prkb6dTo7yigND2C6PX+7wxU03Ih/AvtstO3OXd74ABNagqIAcVqGDzWuOhoxrm5Su/pBil14mv/KJcbH9sZVUWxT6WSEL3+5nuD8c3Jv+iu1Vn7mI+aMDw77aNFRU44kOwbobpguQTdKR1NKspWkxVumBzehsB/iGiUaQNOksSiuy4/TZ68bZhyUaP1F+v8ZByjoZ8Fu/PKzwp9PTP6pgZ0PgiNyNvIxeiAoHr41uQcVToR7aHpFq7fheh1frHyfaO14/7rEb0+P3eE9M72KJc1VttkHqN9YZr7tun95KnbhkpOthfPUJ4a9cIHY1qAgcK/ELXp6MopOSrjGMsQZiDA4kzNTIx4zi7Fom9i2m3pT4tkENxSTkanmmhX6AqzovnR7w9FROvEIbyPlOh0XggaRvnTb6L8TkejBmXKlJHZrY5MRraMRG94dGdUdeX2z1KQV+eNFE7zcc4zVeTk82351U1D5D+vGxSRt08Z6HxgqpH3EBozoxdO1Ps0qIzkWiNKDb2ZHzyxW174W0nM5pzY/uvPi+QcJN0o6skmqk/maR7/YYHcc8Vp2sulFHTqdaqHT7c5eezwO6LryMlmzgC1RuyLKYZ7Fu2Vx9sSvd5XKNMxm5XM6JUuIeOGZ+8eETONkVLQCSSDIFb46oj1igyW3LSArk3oProBzI2fjF5Dj7bc7tvLJ4t/1BS9wptoXZ5ant/aNw6AfjleWfLjQqF9ikUpB50qhu4fc9U6mnFenvK5dcd0+6iWqG6c6HWvmp/VteM+Fb3ekfjolREzC5heva9ILm4qctXdgw+5GFLKQWdagEU8qwC8jliZywcITQvo2oXuC41ef9ha9IoHf+SWofLzaxITvdJOcPLltXlFmA/Aiv8Y9MHnlf4nH14bSDnovCeC9AZqHnWUA99alxbQtQ3fF0/0+tC1jF6HqC7obbSHaB+oDukhcYIlFj31fqnM/v3O4KaqCqtTQGda4B9IC+yKkhb4NtMCcA3bA4WKXjGz1LbotZ88cWuBpON+dEFbLBAJOHX3Sz8plIEo+YtGfIZf//UQykkOqGnowYMHp1698Oaoh7nkcfl6feZxCtICY4ZkxA2E++BMlLFkm3OvDMhiEWe1nsf8bFujV4JYB8A5yfInRL0s+YtGarnn8/sV6PS2zKYyn04Z6bxJJy1QrgWWAdAVraQFoj2ou58TB8WH69scvb78E0avaTENMUMIJq7mwv9+8raCmFUBrPK68+k98uR7RyUd90KV6lKngU6PgykB1v/p6Kopuarcug2xku50tY8zN270ujxKss09+YIzGL0WoSAoUxtEudVjD84cJL+ZPaR5QsI9P/Q/C5xYCPvS/5RKFgEPPYjtTgOdN8LREC0twDK4yYWtpwXCnifiqxu9fv+JXfLi31uPXumFsGQkNHqloeVInQ+w779GvXAu4jruDnpmsx7ZKcs3nIgqCZ0GOm+SPvsK3JwuSmSJHA1qsCNDvQkJN3qdu7AN0SuqvJCCFa7c4H1RL9OoL7hjmNyO2alYxBLqmfN3IOKuUiOcbWkDLDCNwVPz+xOSVeEV6+bcY6zUYmn0+SizY0F+OLHIk6UM/qb1o+HH4/nOGham3eArKwAuHtOrhZ4N7Ss7w6Nsyh6UVVA9PYew/upzckObRGzTcDMJxwXIzL0Q5AA+XFiWhxqfsQXZMu3MHhWXFHj+GN30RnSbnB0cSfTZv960OCv0KqxxoR/8+uoyNbMUeqw92/SaKF2MXjmpMv/moWrGXtcXo9enMbqpLmLV4fDc5Sg6cqcUaYwL+qE4VdVEOuXaHFDMKUFo0579sNzT6aC7aQGOeBZxhtOM83OjlnCEt23Ldw54ejYLMffKQih6IdHWR9Hnbw1wLiT+++YqFLoOUhVqnGQ/DRIa6q2491UDdUWKfEq3RYr+My2wv7RePmRAc2FexFWnIS1QAD17EMWdFNVEEHtxotcyrKgLyMK7hketHG7tekWos59/sxPZttbWPd6phtS9CVqbaGkBBh80aizBSzQR+FXQ8df+bgfK4mLPvUa7dnvWPHUJ0NPgHdDiR3twTm6kwedOPOwo8+DcKyqHv8PoFSvoUkFdAnQaOOr0d2GQdHQOpvFYrB9vfkTXl26fil6xOIvuXmtzr7rz27rPrbnsEqDzppFzkrf+iWoBTcaPoHBdKmdmkkWMXlmLfj3cvk9bmfSO5x6YNuDrtT74vFp+/86RhpWfHg52uiF1H8AH1DeixGIz0gKsUw+nq87JkceXH1WjXecZhLdvz3d6UiVNr8K6sOkdNPH0Q4BRJKqmJJne4Mo6Lv51Vl6jODbQ2JhvNXYd0AkklzK+vbZcC/oYrHyYWJiFUVitfO14wIinLdO8g/tEBmrhfbC6gKunnYW8dbJlP94xAPeR+yo0b93web0ImiDOSDV5YZ26zCvkONKWr6uQ+64eEFFzTtfy24gK6ROzXTKIGQdmBHXxAq/H1Rer8L4yBTBG8CHU17MqgbaGdsl9rQnzPfxEI6TA7MSsT492hTj2M0fCBa+ri/XVApdPzFEvZNOo/TiuEr0pLUY2vBkuzdERl1Y+gBJuvumDo5q5GQ4Aup60Owz/CX4Msr3Z9bZpW57PDDe7HqN1qg65aQHd9bgs/UKkYNtaLaDrI9Y+JqZyUfrGFEA48VhpVaP0RF6GAKtJidgAt+jC4LsQxa7Y8/y0euSBrA34obsWDTrzC0cOly4yJ60jLiKI41l1XUTdRwlicoqjPZyqMaqZNmhlJIefdvI7QbfNYiTdbNMTSNuCtzOUqrdSnmzSaVvU3fvwNowPN+urBS4d1wtvxEhXa3kSfZMczXyPgM474gt4KvB+ML5Ftb1kiPUZzzWPvTzuKK7yqfvzju3tMLHnOZlHXZ/Ut1wimYyiUI50ZgN1pF5ji9HeLsjBRfzsTq0R9Kxi30qO8GuCLzjpdt3lUr+P1QKMDLmCTkcqLRDDO9Cd09Z9fEWhjo6jOIr5H50U6NqH7jM8aYDXXnX8pQlQL02g9/L1WQZObFQHQ1t30jYl+DheosDl4jriAl6++YhGN5FEQJkP1xEnM9qXhsAotwKWYdiPuf2qkb7n+eF+6PmH8LvJSPi2S4Dc/hL2n7r9LdQ86gqB6KJ1tFpAd6N0+aKpF/rk7Zk5xA8G4rzAKyWLJ3/kXrPZTJf8efJysRueMXyxK5XcE5P9n17MBqQFGIjoiNUCPTJQkJSgwa4CI2Q7+WJmHTEvE7dqwS/x2kH/Pgn65oX22Qw6d5p1mfPwc46r+MuxnU18QL5F4x0kwXQ0Fq+QmjAC1QIJUjHkXTaYyFdh6ehweUN8oKu3uliVhhW8uWzJ+AOhfbYA/firZ1Y3NFqzwJ0PDS+TTp2rahhKc/4xtBzCvXlOHnCymO/2SgTRXeQLf3RTdzx2HKnn0EXGMa9Jwyn2CSMYuKHkxSl/C2/bAnQerHp5cgl+6niGHax7Tsitpl8KDz8xFd8Z9fGF93x5so4un9Rb5Uno6nWU2AdfH5KVHjnSObdZjmBNBZWxLoQGSkvYwS3A8IqSF6GyNRQBOtuULTmvsnTxxB9YVuB6VG1sxW9O4zc1wb24lZrminHsopzRH482lTccc6eszEpEWoDLbmhEdbEPk1p8U5NTxqF5AAxORyUbVWI1PNbQEJhW9uI5n2laql36zE5T6/IXJi7Nu3H1CsO0r4OmmY2M5CT8oGmmw3IMjURZsWh3h/3pGbas3OKXE5hJy4lMs8s1WESwbAMOejwdUoaIVaR/nt6JKK1GoVAQDEF61lG4+Ks2GPRgQbId3InZl7cxQBeWLJ70ZYzHUYdigs4WHPX4txA9L8qfs34UfM7J2B6NFVmDxLB6i92q0KkLtfcPhX0vSqq3H6geC/98RHg/VwL0MW8e/hjvVy/Xim34CVG+21h+ePawjAk4HDG1byFN4q+r/dQH74aaDGOtFvnw4wC+2BJzo8db/XnJc1Njr7EMua7DuJAdXXXTrq8fI2lpUyPvz8LSjjXLjCEXHIw8Ft8eu65sqmTkjok4K+AvNnyZH0Xsb+eO/wWrg46Do/7gYAAAAABJRU5ErkJggg==';
        this._readyState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])() ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Loading : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
        this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Loading;
        // https://github.com/tronprotocol/tips/blob/master/tip-1193.md
        this._supportNewTronProtocol = false;
        this._tronLinkMessageHandler = (e)=>{
            var _a, _b, _c, _d, _e;
            const message = (_a = e.data) === null || _a === void 0 ? void 0 : _a.message;
            if (!message) {
                return;
            }
            if (message.action === 'accountsChanged') {
                setTimeout(()=>{
                    var _a;
                    const preAddr = this.address || '';
                    if ((_a = this._wallet) === null || _a === void 0 ? void 0 : _a.ready) {
                        const address = message.data.address;
                        this.setAddress(address);
                        this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                    } else {
                        this.setAddress(null);
                        this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
                    }
                    this.emit('accountsChanged', this.address || '', preAddr);
                    if (!preAddr && this.address) {
                        this.emit('connect', this.address);
                    } else if (preAddr && !this.address) {
                        this.emit('disconnect');
                    }
                }, 200);
            } else if (message.action === 'setNode') {
                this.emit('chainChanged', {
                    chainId: ((_c = (_b = message.data) === null || _b === void 0 ? void 0 : _b.node) === null || _c === void 0 ? void 0 : _c.chainId) || ''
                });
            } else if (message.action === 'connect') {
                const address = ((_e = (_d = this._wallet.tronWeb) === null || _d === void 0 ? void 0 : _d.defaultAddress) === null || _e === void 0 ? void 0 : _e.base58) || '';
                this.setAddress(address);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                this.emit('connect', address);
            } else if (message.action === 'disconnect') {
                this.setAddress(null);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
                this.emit('disconnect');
            }
        };
        this._onChainChanged = (data)=>{
            this.emit('chainChanged', data);
        };
        this._onAccountsChanged = ()=>{
            var _a, _b, _c;
            const preAddr = this.address || '';
            const curAddr = ((_a = this._wallet) === null || _a === void 0 ? void 0 : _a.tronWeb) && ((_c = (_b = this._wallet) === null || _b === void 0 ? void 0 : _b.tronWeb.defaultAddress) === null || _c === void 0 ? void 0 : _c.base58) || '';
            if (!curAddr) {
                // change to a new address and if it's disconnected, data will be empty
                // tronlink will emit accountsChanged many times, only process when connected
                this.setAddress(null);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
            } else {
                const address = curAddr;
                this.setAddress(address);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
            }
            this.emit('accountsChanged', this.address || '', preAddr);
            if (!preAddr && this.address) {
                this.emit('connect', this.address);
            } else if (preAddr && !this.address) {
                this.emit('disconnect');
            }
        };
        this._checkPromise = null;
        this._updateWallet = ()=>{
            var _a, _b, _c, _d, _e, _f, _g, _h, _j;
            let state = this.state;
            let address = this.address;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])()) {
                if (window.tronLink) {
                    this._wallet = window.tronLink;
                } else {
                    this._wallet = {
                        ready: !!((_a = window.tronWeb) === null || _a === void 0 ? void 0 : _a.defaultAddress),
                        tronWeb: window.tronWeb,
                        request: ()=>Promise.resolve(true)
                    };
                }
                address = ((_c = (_b = this._wallet.tronWeb) === null || _b === void 0 ? void 0 : _b.defaultAddress) === null || _c === void 0 ? void 0 : _c.base58) || null;
                state = address ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
            } else if (window.tron && window.tron.isTronLink) {
                this._supportNewTronProtocol = true;
                this._wallet = window.tron;
                this._listenTronEvent();
                try {
                    address = ((_d = this._wallet) === null || _d === void 0 ? void 0 : _d.tronWeb) && ((_f = (_e = this._wallet.tronWeb) === null || _e === void 0 ? void 0 : _e.defaultAddress) === null || _f === void 0 ? void 0 : _f.base58) || null;
                    state = address ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                } catch (e) {
                    console.error('Unknow error: ' + e, ' Please install TronLink extension wallet.');
                    address = null;
                    state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                    this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
                    this.emit('readyStateChanged', this.readyState);
                    return;
                }
            } else if (window.tronLink) {
                this._wallet = window.tronLink;
                this._listenTronLinkEvent();
                address = ((_h = (_g = this._wallet.tronWeb) === null || _g === void 0 ? void 0 : _g.defaultAddress) === null || _h === void 0 ? void 0 : _h.base58) || null;
                state = this._wallet.ready ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
            } else if (window.tronWeb) {
                // fake tronLink
                this._wallet = {
                    ready: window.tronWeb.ready,
                    tronWeb: window.tronWeb,
                    request: ()=>Promise.resolve(true)
                };
                address = ((_j = this._wallet.tronWeb.defaultAddress) === null || _j === void 0 ? void 0 : _j.base58) || null;
                state = this._wallet.ready ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
            } else {
                // no tronlink support
                this._wallet = null;
                address = null;
                state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound;
            }
            // In TronLink App, account should be connected
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && state === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect) {
                this.checkForWalletReadyForApp();
            }
            this.setAddress(address);
            this.setState(state);
        };
        this.checkReadyInterval = null;
        const { checkTimeout = 30 * 1000, dappIcon = '', dappName = '', openUrlWhenWalletNotFound = true, openTronLinkAppOnMobile = true } = config;
        if (typeof checkTimeout !== 'number') {
            throw new Error('[TronLinkAdapter] config.checkTimeout should be a number');
        }
        this.config = {
            checkTimeout,
            openTronLinkAppOnMobile,
            openUrlWhenWalletNotFound,
            dappIcon,
            dappName
        };
        this._connecting = false;
        this._wallet = null;
        this._address = null;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
            this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
            this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound);
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTron"])() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && (window.tronLink || window.tronWeb)) {
            this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
            this._updateWallet();
        } else {
            this._checkWallet().then(()=>{
                if (this.connected) {
                    this.emit('connect', this.address || '');
                }
            });
        }
    }
    get address() {
        return this._address;
    }
    get state() {
        return this._state;
    }
    get readyState() {
        return this._readyState;
    }
    get connecting() {
        return this._connecting;
    }
    /**
     * Get network information used by TronLink.
     * @returns {Network} Current network information.
     */ network() {
        return __awaiter(this, void 0, void 0, function*() {
            var _a;
            try {
                yield this._checkWallet();
                if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                const tronWeb = ((_a = this._wallet) === null || _a === void 0 ? void 0 : _a.tronWeb) || window.tronWeb;
                if (!tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                try {
                    return yield getNetworkInfoByTronWeb(tronWeb);
                } catch (e) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletGetNetworkError"](e === null || e === void 0 ? void 0 : e.message, e);
                }
            } catch (e) {
                this.emit('error', e);
                throw e;
            }
        });
    }
    connect() {
        return __awaiter(this, void 0, void 0, function*() {
            var _a, _b;
            try {
                this.checkIfOpenTronLink();
                if (this.connected || this.connecting) return;
                yield this._checkWallet();
                if (this.state === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound) {
                    if (this.config.openUrlWhenWalletNotFound !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                        window.open(this.url, '_blank');
                    }
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
                }
                // lower version only support window.tronWeb, no window.tronLink
                if (!this._wallet) return;
                this._connecting = true;
                if (this._supportNewTronProtocol) {
                    const wallet = this._wallet;
                    try {
                        const res = yield wallet.request({
                            method: 'eth_requestAccounts'
                        });
                        const address = res[0];
                        this.setAddress(address);
                        this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                        this._listenTronEvent();
                        if (!this._wallet.tronWeb) {
                            yield (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["waitTronwebReady"])(this._wallet);
                        }
                    } catch (error) {
                        let message = (error === null || error === void 0 ? void 0 : error.message) || error || 'Connect TronLink wallet failed.';
                        if (error.code === -32002) {
                            message = 'The same DApp has already initiated a request to connect to TronLink wallet, and the pop-up window has not been closed.';
                        }
                        if (error.code === 4001) {
                            message = 'The user rejected connection.';
                        }
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"](message, error);
                    }
                } else if (window.tronLink) {
                    const wallet = this._wallet;
                    try {
                        const res = yield wallet.request({
                            method: 'tron_requestAccounts'
                        });
                        if (!res) {
                            // 1. wallet is locked
                            // 2. tronlink is first installed and there is no wallet account
                            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"]('TronLink wallet is locked or no wallet account is avaliable.');
                        }
                        if (res.code === 4000) {
                            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"]('The same DApp has already initiated a request to connect to TronLink wallet, and the pop-up window has not been closed.');
                        }
                        if (res.code === 4001) {
                            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"]('The user rejected connection.');
                        }
                    } catch (error) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"](error === null || error === void 0 ? void 0 : error.message, error);
                    }
                    const address = ((_a = wallet.tronWeb.defaultAddress) === null || _a === void 0 ? void 0 : _a.base58) || '';
                    this.setAddress(address);
                    this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                    this._listenTronLinkEvent();
                } else if (window.tronWeb) {
                    const wallet = this._wallet;
                    const address = ((_b = wallet.tronWeb.defaultAddress) === null || _b === void 0 ? void 0 : _b.base58) || '';
                    this.setAddress(address);
                    this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                } else {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"]('Cannot connect wallet.');
                }
                this.connected && this.emit('connect', this.address || '');
            } catch (error) {
                this.emit('error', error);
                throw error;
            } finally{
                this._connecting = false;
            }
        });
    }
    disconnect() {
        return __awaiter(this, void 0, void 0, function*() {
            if (this._supportNewTronProtocol) {
                this._stopListenTronEvent();
            } else {
                this._stopListenTronLinkEvent();
            }
            if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) {
                return;
            }
            this.setAddress(null);
            this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
            this.emit('disconnect');
        });
    }
    signTransaction(transaction, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.sign(transaction, privateKey);
                } catch (error) {
                    if (error instanceof Error) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    multiSign(transaction, privateKey, permissionId) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.multiSign(transaction, privateKey, permissionId);
                } catch (error) {
                    if (error instanceof Error) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    signMessage(message, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.signMessageV2(message, privateKey);
                } catch (error) {
                    if (error instanceof Error) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error.message, error);
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error, new Error(error));
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    /**
     * Switch to target chain. If current chain is the same as target chain, the call will success immediately.
     * Available chainIds:
     * - Mainnet: 0x2b6653dc
     * - Shasta: 0x94a9059e
     * - Nile: 0xcd8690dc
     * @param chainId chainId
     */ switchChain(chainId) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                yield this._checkWallet();
                if (this.state === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound) {
                    if (this.config.openUrlWhenWalletNotFound !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                        window.open(this.url, '_blank');
                    }
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
                }
                if (!this._supportNewTronProtocol) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSwitchChainError"]("Current version of TronLink doesn't support switch chain operation.");
                }
                const wallet = this._wallet;
                try {
                    yield wallet.request({
                        method: 'wallet_switchEthereumChain',
                        params: [
                            {
                                chainId
                            }
                        ]
                    });
                } catch (e) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSwitchChainError"]((e === null || e === void 0 ? void 0 : e.message) || e, e instanceof Error ? e : new Error(e));
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    checkAndGetWallet() {
        return __awaiter(this, void 0, void 0, function*() {
            this.checkIfOpenTronLink();
            yield this._checkWallet();
            if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            const wallet = this._wallet;
            if (!wallet || !wallet.tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            return wallet;
        });
    }
    _listenTronLinkEvent() {
        this._stopListenTronLinkEvent();
        window.addEventListener('message', this._tronLinkMessageHandler);
    }
    _stopListenTronLinkEvent() {
        window.removeEventListener('message', this._tronLinkMessageHandler);
    }
    checkIfOpenTronLink() {
        const { dappName = '', dappIcon = '' } = this.config;
        if (this.config.openTronLinkAppOnMobile === false) {
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openTronLink"])({
            dappIcon,
            dappName
        })) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
        }
    }
    // following code is for TIP-1193
    _listenTronEvent() {
        var _a, _b;
        this._stopListenTronEvent();
        this._stopListenTronLinkEvent();
        const wallet = this._wallet;
        (_a = wallet.on) === null || _a === void 0 ? void 0 : _a.call(wallet, 'chainChanged', this._onChainChanged);
        (_b = wallet.on) === null || _b === void 0 ? void 0 : _b.call(wallet, 'accountsChanged', this._onAccountsChanged);
    }
    _stopListenTronEvent() {
        var _a, _b;
        const wallet = this._wallet;
        (_a = wallet.removeListener) === null || _a === void 0 ? void 0 : _a.call(wallet, 'chainChanged', this._onChainChanged);
        (_b = wallet.removeListener) === null || _b === void 0 ? void 0 : _b.call(wallet, 'accountsChanged', this._onAccountsChanged);
    }
    /**
     * check if wallet exists by interval, the promise only resolve when wallet detected or timeout
     * @returns if wallet exists
     */ _checkWallet() {
        if (this.readyState === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found) {
            return Promise.resolve(true);
        }
        if (this._checkPromise) {
            return this._checkPromise;
        }
        const interval = 100;
        const checkTronTimes = Math.floor(2000 / interval);
        const maxTimes = Math.floor(this.config.checkTimeout / interval);
        let times = 0, timer;
        this._checkPromise = new Promise((resolve)=>{
            const check = ()=>{
                times++;
                const isSupport = times < checkTronTimes && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTron"])() : (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTronLink"])();
                if (isSupport || times > maxTimes) {
                    timer && clearInterval(timer);
                    this._readyState = isSupport ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
                    this._updateWallet();
                    this.emit('readyStateChanged', this.readyState);
                    resolve(isSupport);
                }
            };
            timer = setInterval(check, interval);
            check();
        });
        return this._checkPromise;
    }
    checkForWalletReadyForApp() {
        if (this.checkReadyInterval) {
            return;
        }
        let times = 0;
        const maxTimes = Math.floor(this.config.checkTimeout / 200);
        const check = ()=>{
            var _a, _b;
            if (window.tronLink ? (_a = window.tronLink.tronWeb) === null || _a === void 0 ? void 0 : _a.defaultAddress : (_b = window.tronWeb) === null || _b === void 0 ? void 0 : _b.defaultAddress) {
                this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                this.checkReadyInterval = null;
                this._updateWallet();
                this.emit('connect', this.address || '');
            } else if (times > maxTimes) {
                this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                this.checkReadyInterval = null;
            } else {
                times++;
            }
        };
        this.checkReadyInterval = setInterval(check, 200);
    }
    setAddress(address) {
        this._address = address;
    }
    setState(state) {
        const preState = this.state;
        if (state !== preState) {
            this._state = state;
            this.emit('stateChanged', state);
        }
    }
} //# sourceMappingURL=adapter.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-react-hooks/lib/esm/useWallet.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletContext",
    ()=>WalletContext,
    "useWallet",
    ()=>useWallet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
function printError() {
    console.error(`
You are using WalletContext without provide the WalletContext.Provider.
Please wrap your sub-components with a WalletProvider and provide required values.
`);
}
const DEFAULT_CONTEXT = {
    autoConnect: false,
    connecting: false,
    connected: false,
    disconnecting: false,
    /* eslint-disable */ select (_name) {
        printError();
    },
    connect () {
        printError();
        return Promise.reject();
    },
    disconnect () {
        printError();
        return Promise.reject();
    },
    signTransaction (_transaction) {
        printError();
        return Promise.reject();
    },
    signMessage (_message) {
        printError();
        return Promise.reject();
    }
};
Object.defineProperty(DEFAULT_CONTEXT, 'wallets', {
    get () {
        printError();
        return [];
    }
});
Object.defineProperty(DEFAULT_CONTEXT, 'wallet', {
    get () {
        printError();
        return null;
    }
});
Object.defineProperty(DEFAULT_CONTEXT, 'address', {
    get () {
        printError();
        return null;
    }
});
const WalletContext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(DEFAULT_CONTEXT);
function useWallet() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(WalletContext);
} //# sourceMappingURL=useWallet.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-react-hooks/lib/esm/useLocalStorage.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLocalStorage",
    ()=>useLocalStorage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
;
;
function useLocalStorage(key, defaultState) {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useLocalStorage.useState": ()=>{
            try {
                const value = localStorage.getItem(key);
                if (value) return JSON.parse(value);
            } catch (error) {
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                    console.error(error);
                }
            }
            return defaultState;
        }
    }["useLocalStorage.useState"]);
    const isFirstRender = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLocalStorage.useEffect": ()=>{
            if (isFirstRender.current) {
                isFirstRender.current = false;
                return;
            }
            try {
                if (state === null) {
                    localStorage.removeItem(key);
                } else {
                    localStorage.setItem(key, JSON.stringify(state));
                }
            } catch (error) {
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                    console.error(error);
                }
            }
        }
    }["useLocalStorage.useEffect"], [
        state,
        key
    ]);
    return [
        state,
        setState
    ];
} //# sourceMappingURL=useLocalStorage.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-react-hooks/lib/esm/WalletProvider.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletProvider",
    ()=>WalletProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/adapter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$react$2d$hooks$2f$lib$2f$esm$2f$useWallet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-react-hooks/lib/esm/useWallet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$react$2d$hooks$2f$lib$2f$esm$2f$useLocalStorage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-react-hooks/lib/esm/useLocalStorage.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
;
;
;
;
const initialState = {
    wallet: null,
    address: null,
    connected: false,
    adapter: null
};
const WalletProvider = function({ children, adapters: adaptersPro = null, onError = (error)=>console.error(error), onReadyStateChanged, onConnect, onDisconnect, onAccountsChanged, onChainChanged, onAdapterChanged, localStorageKey = 'tronAdapterName', autoConnect = true, disableAutoConnectOnLoad = false }) {
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$react$2d$hooks$2f$lib$2f$esm$2f$useLocalStorage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])(localStorageKey, null);
    const [{ wallet, connected, address, adapter }, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState);
    const [connecting, setConnecting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [disconnecting, setDisconnecting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isConnecting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isDisconnecting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // set default supported adapters
    const adapters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "WalletProvider.useMemo[adapters]": ()=>{
            if (adaptersPro === null) {
                return [
                    new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TronLinkAdapter"]()
                ];
            }
            return adaptersPro;
        }
    }["WalletProvider.useMemo[adapters]"], [
        adaptersPro
    ]);
    const [wallets, setWallets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "WalletProvider.useState": ()=>adapters.map({
                "WalletProvider.useState": (adapter)=>({
                        adapter,
                        state: adapter.state
                    })
            }["WalletProvider.useState"])
    }["WalletProvider.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": function() {
            setWallets({
                "WalletProvider.useEffect": (prevWallets)=>adapters.map({
                        "WalletProvider.useEffect": (adapter, index)=>{
                            const wallet = prevWallets[index];
                            if (wallet && wallet.adapter === adapter && wallet.state === adapter.state) {
                                return wallet;
                            }
                            return {
                                adapter,
                                state: adapter.state
                            };
                        }
                    }["WalletProvider.useEffect"])
            }["WalletProvider.useEffect"]);
            function handleStateChange() {
                setWallets({
                    "WalletProvider.useEffect.handleStateChange": (prevWallets)=>{
                        const index = prevWallets.findIndex({
                            "WalletProvider.useEffect.handleStateChange.index": (wallet)=>wallet.adapter === this
                        }["WalletProvider.useEffect.handleStateChange.index"]);
                        if (index === -1) {
                            return prevWallets;
                        }
                        return prevWallets.map({
                            "WalletProvider.useEffect.handleStateChange": (wallet, idx)=>{
                                if (idx === index) {
                                    return Object.assign(Object.assign({}, wallet), {
                                        state: wallet.adapter.state
                                    });
                                }
                                return wallet;
                            }
                        }["WalletProvider.useEffect.handleStateChange"]);
                    }
                }["WalletProvider.useEffect.handleStateChange"]);
            }
            adapters.forEach({
                "WalletProvider.useEffect": (adapter)=>adapter.on('stateChanged', handleStateChange, adapter)
            }["WalletProvider.useEffect"]);
            return ({
                "WalletProvider.useEffect": ()=>adapters.forEach({
                        "WalletProvider.useEffect": (adapter)=>adapter.off('stateChanged', handleStateChange, adapter)
                    }["WalletProvider.useEffect"])
            })["WalletProvider.useEffect"];
        }
    }["WalletProvider.useEffect"], [
        adapters
    ]);
    // Set state when choosen wallet changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": function() {
            const wallet = name && wallets.find({
                "WalletProvider.useEffect": (item)=>item.adapter.name === name
            }["WalletProvider.useEffect"]);
            if (wallet) {
                setState({
                    wallet,
                    adapter: wallet.adapter,
                    connected: wallet.adapter.connected,
                    address: wallet.adapter.address
                });
            } else {
                setState(initialState);
            }
        }
    }["WalletProvider.useEffect"], [
        name,
        wallets
    ]);
    const preAdapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": function() {
            if (adapter !== preAdapter.current) {
                onAdapterChanged === null || onAdapterChanged === void 0 ? void 0 : onAdapterChanged(adapter);
                preAdapter.current = adapter;
            }
        }
    }["WalletProvider.useEffect"], [
        adapter,
        onAdapterChanged
    ]);
    const handleConnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleConnect]": function(addr) {
            if (!adapter) {
                return setName(null);
            }
            setState({
                "WalletProvider.useCallback[handleConnect]": (state)=>Object.assign(Object.assign({}, state), {
                        connected: adapter.connected,
                        address: adapter.address
                    })
            }["WalletProvider.useCallback[handleConnect]"]);
            onConnect === null || onConnect === void 0 ? void 0 : onConnect(addr);
        }
    }["WalletProvider.useCallback[handleConnect]"], [
        adapter,
        setName,
        onConnect
    ]);
    const handleError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleError]": function(error) {
            onError(error);
            return error;
        }
    }["WalletProvider.useCallback[handleError]"], [
        onError
    ]);
    const handleAccountChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleAccountChange]": function(address, preAddr) {
            setState({
                "WalletProvider.useCallback[handleAccountChange]": (state)=>Object.assign(Object.assign({}, state), {
                        address
                    })
            }["WalletProvider.useCallback[handleAccountChange]"]);
            onAccountsChanged === null || onAccountsChanged === void 0 ? void 0 : onAccountsChanged(address, preAddr);
        }
    }["WalletProvider.useCallback[handleAccountChange]"], [
        onAccountsChanged
    ]);
    const handleDisconnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleDisconnect]": function() {
            onDisconnect === null || onDisconnect === void 0 ? void 0 : onDisconnect();
        }
    }["WalletProvider.useCallback[handleDisconnect]"], [
        onDisconnect
    ]);
    const handleReadyStateChanged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleReadyStateChanged]": function(readyState) {
            onReadyStateChanged === null || onReadyStateChanged === void 0 ? void 0 : onReadyStateChanged(readyState);
        }
    }["WalletProvider.useCallback[handleReadyStateChanged]"], [
        onReadyStateChanged
    ]);
    const handleChainChanged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[handleChainChanged]": function(chainData) {
            onChainChanged === null || onChainChanged === void 0 ? void 0 : onChainChanged(chainData);
        }
    }["WalletProvider.useCallback[handleChainChanged]"], [
        onChainChanged
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": function() {
            if (adapter) {
                adapter.on('connect', handleConnect);
                adapter.on('error', handleError);
                adapter.on('accountsChanged', handleAccountChange);
                adapter.on('chainChanged', handleChainChanged);
                adapter.on('readyStateChanged', handleReadyStateChanged);
                adapter.on('disconnect', handleDisconnect);
                return ({
                    "WalletProvider.useEffect": ()=>{
                        adapter.off('connect', handleConnect);
                        adapter.off('error', handleError);
                        adapter.off('accountsChanged', handleAccountChange);
                        adapter.off('chainChanged', handleChainChanged);
                        adapter.off('readyStateChanged', handleReadyStateChanged);
                        adapter.off('disconnect', handleDisconnect);
                    }
                })["WalletProvider.useEffect"];
            }
        }
    }["WalletProvider.useEffect"], [
        adapter,
        handleConnect,
        handleError,
        handleAccountChange,
        handleChainChanged,
        handleReadyStateChanged,
        handleDisconnect
    ]);
    // disconnect the previous when wallet changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": ()=>{
            return ({
                "WalletProvider.useEffect": ()=>{
                    adapter === null || adapter === void 0 ? void 0 : adapter.disconnect();
                }
            })["WalletProvider.useEffect"];
        }
    }["WalletProvider.useEffect"], [
        adapter
    ]);
    const hasManuallySetName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // auto connect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WalletProvider.useEffect": function() {
            const canAutoConnect = autoConnect && (!disableAutoConnectOnLoad || hasManuallySetName.current);
            if (isConnecting.current || !canAutoConnect || !adapter) {
                return;
            }
            (function connect() {
                return __awaiter(this, void 0, void 0, {
                    "WalletProvider.useEffect.connect": function*() {
                        isConnecting.current = true;
                        setConnecting(true);
                        try {
                            yield adapter.connect();
                        } catch (error) {
                        // setName(null);
                        } finally{
                            setConnecting(false);
                            isConnecting.current = false;
                        }
                    }
                }["WalletProvider.useEffect.connect"]);
            })();
        }
    }["WalletProvider.useEffect"], [
        isConnecting,
        autoConnect,
        adapter,
        setName,
        disableAutoConnectOnLoad
    ]);
    const select = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[select]": (name)=>{
            hasManuallySetName.current = true;
            setName(name);
        }
    }["WalletProvider.useCallback[select]"], [
        setName
    ]);
    const connect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[connect]": function() {
            return __awaiter(this, void 0, void 0, {
                "WalletProvider.useCallback[connect]": function*() {
                    if (isConnecting.current || isDisconnecting.current || connected) {
                        return;
                    }
                    if (!adapter) throw handleError(new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotSelectedError"]());
                    isConnecting.current = true;
                    setConnecting(true);
                    try {
                        yield adapter.connect();
                    } catch (error) {
                        setName(null);
                        throw error;
                    } finally{
                        setConnecting(false);
                        isConnecting.current = false;
                    }
                }
            }["WalletProvider.useCallback[connect]"]);
        }
    }["WalletProvider.useCallback[connect]"], [
        isConnecting,
        isDisconnecting,
        adapter,
        connected,
        handleError,
        setName
    ]);
    const disconnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[disconnect]": function() {
            return __awaiter(this, void 0, void 0, {
                "WalletProvider.useCallback[disconnect]": function*() {
                    if (isDisconnecting.current) return;
                    if (!adapter) return setName(null);
                    isDisconnecting.current = true;
                    setDisconnecting(true);
                    try {
                        yield adapter.disconnect();
                        setName(null);
                    } catch (error) {
                        setName(null);
                        throw error;
                    } finally{
                        setDisconnecting(false);
                        isDisconnecting.current = false;
                    }
                }
            }["WalletProvider.useCallback[disconnect]"]);
        }
    }["WalletProvider.useCallback[disconnect]"], [
        adapter,
        isDisconnecting,
        setName
    ]);
    const signTransaction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[signTransaction]": function(transaction, privateKey) {
            return __awaiter(this, void 0, void 0, {
                "WalletProvider.useCallback[signTransaction]": function*() {
                    if (!adapter) throw handleError(new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotSelectedError"]());
                    return yield adapter.signTransaction(transaction, privateKey);
                }
            }["WalletProvider.useCallback[signTransaction]"]);
        }
    }["WalletProvider.useCallback[signTransaction]"], [
        adapter,
        handleError
    ]);
    const signMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "WalletProvider.useCallback[signMessage]": function(message, privateKey) {
            return __awaiter(this, void 0, void 0, {
                "WalletProvider.useCallback[signMessage]": function*() {
                    if (!adapter) throw handleError(new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotSelectedError"]());
                    return yield adapter.signMessage(message, privateKey);
                }
            }["WalletProvider.useCallback[signMessage]"]);
        }
    }["WalletProvider.useCallback[signMessage]"], [
        adapter,
        handleError
    ]);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$react$2d$hooks$2f$lib$2f$esm$2f$useWallet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletContext"].Provider, {
        value: {
            disableAutoConnectOnLoad,
            autoConnect,
            wallets,
            wallet,
            address,
            connecting,
            connected,
            disconnecting,
            select,
            connect,
            disconnect,
            signTransaction,
            signMessage
        }
    }, children);
}; //# sourceMappingURL=WalletProvider.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tokenpocket/lib/esm/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isInTokenPocket",
    ()=>isInTokenPocket,
    "openTokenPocket",
    ()=>openTokenPocket,
    "supportTokenPocket",
    ()=>supportTokenPocket
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
;
function supportTokenPocket() {
    return !!window.tronWeb && typeof window.tokenpocket !== 'undefined';
}
function isInTokenPocket() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])() && typeof window.tokenpocket !== 'undefined';
}
function openTokenPocket() {
    if (!supportTokenPocket() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && !isInTokenPocket()) {
        const { origin, pathname, search, hash } = window.location;
        const url = origin + pathname + search + hash;
        const params = {
            action: 'open',
            actionId: Date.now() + '',
            callbackUrl: 'http://someurl.com',
            blockchain: 'Tron',
            chain: 'Tron',
            url,
            protocol: 'TokenPocket',
            version: '1.0'
        };
        window.location.href = `tpdapp://open?params=${encodeURIComponent(JSON.stringify(params))}`;
        return true;
    }
    return false;
} //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tokenpocket/lib/esm/adapter.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TokenPocketAdapter",
    ()=>TokenPocketAdapter,
    "TokenPocketAdapterName",
    ()=>TokenPocketAdapterName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/adapter.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/adapter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tokenpocket/lib/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/types.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
;
;
;
const TokenPocketAdapterName = 'TokenPocket';
class TokenPocketAdapter extends __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Adapter"] {
    constructor(config = {}){
        super();
        this.name = TokenPocketAdapterName;
        this.url = 'https://tokenpocket.pro/';
        this.icon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGc+CjxwYXRoIGQ9Ik0xMDQxLjUyIDBILTI3VjEwMjRIMTA0MS41MlYwWiIgZmlsbD0iIzI5ODBGRSIvPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfNDA4XzIyNSkiPgo8cGF0aCBkPSJNNDA2Ljc5NiA0MzguNjQzSDQwNi45MjdDNDA2Ljc5NiA0MzcuODU3IDQwNi43OTYgNDM2Ljk0IDQwNi43OTYgNDM2LjE1NFY0MzguNjQzWiIgZmlsbD0iIzI5QUVGRiIvPgo8cGF0aCBkPSJNNjY3LjYwMiA0NjMuNTMzSDUyMy4yNDlWNzI0LjA3NkM1MjMuMjQ5IDczNi4zODkgNTMzLjIwNCA3NDYuMzQ1IDU0NS41MTcgNzQ2LjM0NUg2NDUuMzMzQzY1Ny42NDcgNzQ2LjM0NSA2NjcuNjAyIDczNi4zODkgNjY3LjYwMiA3MjQuMDc2VjQ2My41MzNaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNDUzLjU2MyAyNzdINDQ4LjcxNkgxOTAuMjY5QzE3Ny45NTUgMjc3IDE2OCAyODYuOTU1IDE2OCAyOTkuMjY5VjM4OS42NTNDMTY4IDQwMS45NjcgMTc3Ljk1NSA0MTEuOTIyIDE5MC4yNjkgNDExLjkyMkgyNTAuOTE4SDI3NS4wMjFWNDM4LjY0NFY3MjQuNzMxQzI3NS4wMjEgNzM3LjA0NSAyODQuOTc2IDc0NyAyOTcuMjg5IDc0N0gzOTIuMTI4QzQwNC40NDEgNzQ3IDQxNC4zOTYgNzM3LjA0NSA0MTQuMzk2IDcyNC43MzFWNDM4LjY0NFY0MzYuMTU2VjQxMS45MjJINDM4LjQ5OUg0NDguMzIzSDQ1My4xN0M0OTAuMzcyIDQxMS45MjIgNTIwLjYzMSAzODEuNjYzIDUyMC42MzEgMzQ0LjQ2MUM1MjEuMDI0IDMwNy4yNTkgNDkwLjc2NSAyNzcgNDUzLjU2MyAyNzdaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNjY3LjczNSA0NjMuNTMzVjY0NS4zNUM2NzIuNzEzIDY0Ni41MjkgNjc3LjgyMSA2NDcuNDQ2IDY4My4wNjEgNjQ4LjIzMkM2OTAuMzk3IDY0OS4yOCA2OTcuOTk0IDY0OS45MzUgNzA1LjU5MiA2NTAuMDY2QzcwNS45ODUgNjUwLjA2NiA3MDYuMzc4IDY1MC4wNjYgNzA2LjkwMiA2NTAuMDY2VjUwNS40NUM2ODUuMDI2IDUwNC4wMDkgNjY3LjczNSA0ODUuODAxIDY2Ny43MzUgNDYzLjUzM1oiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl80MDhfMjI1KSIvPgo8cGF0aCBkPSJNNzA5Ljc4MSAyNzdDNjA2LjgyMiAyNzcgNTIzLjI0OSAzNjAuNTczIDUyMy4yNDkgNDYzLjUzM0M1MjMuMjQ5IDU1Mi4wODQgNTg0Ljk0NiA2MjYuMjI1IDY2Ny43MzMgNjQ1LjM1VjQ2My41MzNDNjY3LjczMyA0NDAuMzQ3IDY4Ni41OTYgNDIxLjQ4NCA3MDkuNzgxIDQyMS40ODRDNzMyLjk2NyA0MjEuNDg0IDc1MS44MyA0NDAuMzQ3IDc1MS44MyA0NjMuNTMzQzc1MS44MyA0ODMuMDUxIDczOC42IDQ5OS40MjUgNzIwLjUyMyA1MDQuMTRDNzE3LjExNyA1MDUuMDU3IDcxMy40NDkgNTA1LjU4MSA3MDkuNzgxIDUwNS41ODFWNjUwLjA2NkM3MTMuNDQ5IDY1MC4wNjYgNzE2Ljk4NiA2NDkuOTM1IDcyMC41MjMgNjQ5LjgwNEM4MTguNTA1IDY0NC4xNzEgODk2LjMxNCA1NjIuOTU2IDg5Ni4zMTQgNDYzLjUzM0M4OTYuNDQ1IDM2MC41NzMgODEyLjg3MiAyNzcgNzA5Ljc4MSAyNzdaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNzA5Ljc4IDY1MC4wNjZWNTA1LjU4MUM3MDguNzMzIDUwNS41ODEgNzA3LjgxNiA1MDUuNTgxIDcwNi43NjggNTA1LjQ1VjY1MC4wNjZDNzA3LjgxNiA2NTAuMDY2IDcwOC44NjQgNjUwLjA2NiA3MDkuNzggNjUwLjA2NloiIGZpbGw9IndoaXRlIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzQwOF8yMjUiIHgxPSI3MDkuODQ0IiB5MT0iNTU2LjgyNyIgeDI9IjY2Ny43NTMiIHkyPSI1NTYuODI3IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IndoaXRlIi8+CjxzdG9wIG9mZnNldD0iMC45NjY3IiBzdG9wLWNvbG9yPSJ3aGl0ZSIgc3RvcC1vcGFjaXR5PSIwLjMyMzMiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSJ3aGl0ZSIgc3RvcC1vcGFjaXR5PSIwLjMiLz4KPC9saW5lYXJHcmFkaWVudD4KPGNsaXBQYXRoIGlkPSJjbGlwMF80MDhfMjI1Ij4KPHJlY3Qgd2lkdGg9IjcyOC40NDgiIGhlaWdodD0iNDcwIiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTY4IDI3NykiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K';
        this._readyState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])() ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Loading : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
        this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Loading;
        this.onAccountsChanged = (accounts)=>{
            const preAddr = this.address || '';
            const curAddr = (accounts === null || accounts === void 0 ? void 0 : accounts[0]) || '';
            if (!curAddr) {
                this.setAddress(null);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
            } else {
                const address = curAddr;
                this.setAddress(address);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
            }
            this.emit('accountsChanged', this.address || '', preAddr);
            if (!preAddr && this.address) {
                this.emit('connect', this.address);
            } else if (preAddr && !this.address) {
                this.emit('disconnect');
            }
        };
        this.checkReadyInterval = null;
        this._checkPromise = null;
        this._updateWallet = ()=>{
            var _a, _b, _c, _d, _e;
            let state = this.state;
            let address = this.address;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTokenPocket"])()) {
                const tron = (_a = window.tokenpocket) === null || _a === void 0 ? void 0 : _a.tron;
                this._wallet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() ? {
                    tron,
                    ready: (_b = window.tronWeb) === null || _b === void 0 ? void 0 : _b.ready,
                    tronWeb: (_c = window.tokenpocket) === null || _c === void 0 ? void 0 : _c.tronWeb
                } : {
                    tron,
                    ready: !!((_d = (tron === null || tron === void 0 ? void 0 : tron.tronWeb).defaultAddress) === null || _d === void 0 ? void 0 : _d.base58) || false,
                    tronWeb: tron === null || tron === void 0 ? void 0 : tron.tronWeb
                };
                address = ((_e = this._wallet.tronWeb.defaultAddress) === null || _e === void 0 ? void 0 : _e.base58) || null;
                state = address ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                if (!address) {
                    this.checkForWalletReady();
                }
            } else {
                this._wallet = null;
                address = null;
                state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound;
            }
            this.setAddress(address);
            this.setState(state);
        };
        const { checkTimeout = 2 * 1000, openUrlWhenWalletNotFound = true, openAppWithDeeplink = true } = config;
        if (typeof checkTimeout !== 'number') {
            throw new Error('[TokenPocketAdapter] config.checkTimeout should be a number');
        }
        this.config = {
            checkTimeout,
            openAppWithDeeplink,
            openUrlWhenWalletNotFound
        };
        this._connecting = false;
        this._wallet = null;
        this._address = null;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTokenPocket"])()) {
            this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
            this._updateWallet();
        } else {
            this._checkWallet().then(()=>{
                if (this.connected) {
                    this.emit('connect', this.address || '');
                }
            });
        }
    }
    get address() {
        return this._address;
    }
    get state() {
        return this._state;
    }
    get readyState() {
        return this._readyState;
    }
    get connecting() {
        return this._connecting;
    }
    /**
     * Get network information.
     * @returns {Network} Current network information.
     */ network() {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                yield this._checkWallet();
                if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                const wallet = this._wallet;
                if (!wallet || !wallet.tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                try {
                    return yield (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNetworkInfoByTronWeb"])(wallet.tronWeb);
                } catch (e) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletGetNetworkError"](e === null || e === void 0 ? void 0 : e.message, e);
                }
            } catch (e) {
                this.emit('error', e);
                throw e;
            }
        });
    }
    connect() {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                this.checkIfOpenApp();
                if (this.connected || this.connecting) return;
                yield this._checkWallet();
                if (this.readyState === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound) {
                    if (this.config.openUrlWhenWalletNotFound !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                        window.open(this.url, '_blank');
                    }
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
                }
                if (!this._wallet) return;
                this._connecting = true;
                const wallet = this._wallet;
                try {
                    const res = yield wallet.tron.request({
                        method: 'eth_requestAccounts'
                    });
                    if (!(res === null || res === void 0 ? void 0 : res[0])) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"]('Request connect error.');
                    }
                    const address = res[0];
                    this.setAddress(address);
                    this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                    this.emit('connect', this.address || '');
                } catch (e) {
                    if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletError"]) {
                        throw e;
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"](e === null || e === void 0 ? void 0 : e.message, e);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            } finally{
                this._connecting = false;
            }
        });
    }
    disconnect() {
        return __awaiter(this, void 0, void 0, function*() {
            if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) {
                return;
            }
            this.setAddress(null);
            this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
            this.emit('disconnect');
        });
    }
    signTransaction(transaction, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.sign(transaction, privateKey);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    multiSign(transaction, privateKey, permissionId) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.multiSign(transaction, privateKey, permissionId);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    signMessage(message, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.signMessageV2(message, privateKey);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    listenTronEvent() {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])()) {
            return;
        }
        this.stopListenTronEvent();
        const wallet = this._wallet;
        if (!wallet || !wallet.tron) return;
        wallet.tron.on('accountsChanged', this.onAccountsChanged);
    }
    stopListenTronEvent() {
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])()) {
            return;
        }
        const wallet = this._wallet;
        if (!wallet || !wallet.tron) return;
        wallet.tron.removeListener('accountsChanged', this.onAccountsChanged);
    }
    checkAndGetWallet() {
        return __awaiter(this, void 0, void 0, function*() {
            this.checkIfOpenApp();
            yield this._checkWallet();
            if (!this.connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            const wallet = this._wallet;
            if (!wallet || !wallet.tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            return wallet;
        });
    }
    checkIfOpenApp() {
        if (this.config.openAppWithDeeplink === false) {
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openTokenPocket"])()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
        }
    }
    checkForWalletReady() {
        if (this.checkReadyInterval) {
            return;
        }
        let times = 0;
        const maxTimes = Math.floor(this.config.checkTimeout / 200);
        const check = ()=>{
            var _a, _b, _c, _d;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && ((_a = window.tronWeb) === null || _a === void 0 ? void 0 : _a.ready)) {
                this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                this.checkReadyInterval = null;
                this._updateWallet();
                this.emit('connect', this.address || '');
            } else if ((_d = (_c = (_b = this._wallet) === null || _b === void 0 ? void 0 : _b.tronWeb) === null || _c === void 0 ? void 0 : _c.defaultAddress) === null || _d === void 0 ? void 0 : _d.base58) {
                this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                this.checkReadyInterval = null;
                this._wallet.ready = true;
                const address = this._wallet.tronWeb.defaultAddress.base58;
                const state = address ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                this.setAddress(address);
                this.setState(state);
                this.emit('connect', this.address || '');
            } else if (times > maxTimes) {
                this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                this.checkReadyInterval = null;
            } else {
                times++;
            }
        };
        this.checkReadyInterval = setInterval(check, 200);
    }
    /**
     * check if wallet exists by interval, the promise only resolve when wallet detected or timeout
     * @returns if wallet exists
     */ _checkWallet() {
        if (this.readyState === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found) {
            return Promise.resolve(true);
        }
        if (this._checkPromise) {
            return this._checkPromise;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])() && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])()) {
            this._checkPromise = new Promise((resolve)=>{
                const timer = setTimeout(()=>{
                    window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIP6963AnnounceProviderEventName"], handler);
                    this._updateWallet();
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTokenPocket"])()) {
                        this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
                        resolve(true);
                    } else {
                        this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
                        resolve(false);
                    }
                    this.emit('readyStateChanged', this._readyState);
                }, this.config.checkTimeout);
                const handler = (event)=>{
                    var _a, _b, _c;
                    const { info, provider } = event.detail;
                    if (info.name === 'TokenPocket') {
                        this._wallet = {
                            ready: !!((_b = (_a = provider.tronWeb) === null || _a === void 0 ? void 0 : _a.defaultAddress) === null || _b === void 0 ? void 0 : _b.base58),
                            tron: provider,
                            tronWeb: provider.tronWeb
                        };
                        this.listenTronEvent();
                        this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
                        const address = ((_c = this._wallet.tronWeb.defaultAddress) === null || _c === void 0 ? void 0 : _c.base58) || null;
                        const state = address ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                        this.setState(state);
                        this.setAddress(address);
                        this.emit('readyStateChanged', this.readyState);
                        window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIP6963AnnounceProviderEventName"], handler);
                        clearTimeout(timer);
                        resolve(true);
                        if (!this.connected) {
                            this.checkForWalletReady();
                        }
                    }
                };
                window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIP6963AnnounceProviderEventName"], handler);
                window.dispatchEvent(new Event(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIP6963RequestProviderEventName"]));
            });
            return this._checkPromise;
        }
        // Support TIP-6963 with wallet extension
        const interval = 100;
        const maxTimes = Math.floor(this.config.checkTimeout / interval);
        let times = 0, timer;
        this._checkPromise = new Promise((resolve)=>{
            const check = ()=>{
                times++;
                const isSupport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tokenpocket$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportTokenPocket"])();
                if (isSupport || times > maxTimes) {
                    timer && clearInterval(timer);
                    this._readyState = isSupport ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
                    this._updateWallet();
                    this.emit('readyStateChanged', this.readyState);
                    resolve(isSupport);
                }
            };
            timer = setInterval(check, interval);
            check();
        });
        return this._checkPromise;
    }
    setAddress(address) {
        this._address = address;
    }
    setState(state) {
        const preState = this.state;
        if (state !== preState) {
            this._state = state;
            this.emit('stateChanged', state);
        }
    }
} //# sourceMappingURL=adapter.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-imtoken/lib/esm/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "openImTokenApp",
    ()=>openImTokenApp,
    "supportImToken",
    ()=>supportImToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
;
function supportImToken() {
    return !!window.imToken && !!window.tronWeb;
}
function openImTokenApp() {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInMobileBrowser"])() && !supportImToken()) {
        const { origin, pathname, search, hash } = window.location;
        const url = origin + pathname + search + hash;
        location.href = `imtokenv2://navigate/DappView?url=${encodeURIComponent(url)}`;
        return true;
    }
    return false;
} //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-imtoken/lib/esm/adapter.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ImTokenAdapter",
    ()=>ImTokenAdapter,
    "ImTokenWalletAdapterName",
    ()=>ImTokenWalletAdapterName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/adapter.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/esm/adapter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$imtoken$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-imtoken/lib/esm/utils.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
;
;
const ImTokenWalletAdapterName = 'imToken Wallet';
class ImTokenAdapter extends __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Adapter"] {
    constructor(config = {}){
        super();
        this.name = ImTokenWalletAdapterName;
        this.url = 'https://token.im/';
        // prettier-ignore
        this.icon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEzIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMyA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMF84OTNfMjU5OSkiPgo8bWFzayBpZD0ibWFzazBfODkzXzI1OTkiIHN0eWxlPSJtYXNrLXR5cGU6bHVtaW5hbmNlIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iNTEzIiBoZWlnaHQ9IjUxMiI+CjxwYXRoIGQ9Ik01MTIuMzE5IDBIMC4zMTkzMzZWNTEySDUxMi4zMTlWMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF84OTNfMjU5OSkiPgo8cGF0aCBkPSJNMzk3Ljc0NiAwSDExNS43NDZDNTIuMjMzMyAwIDAuNzQ2MDk0IDUxLjQ4NzMgMC43NDYwOTQgMTE1VjM5N0MwLjc0NjA5NCA0NjAuNTEzIDUyLjIzMzMgNTEyIDExNS43NDYgNTEySDM5Ny43NDZDNDYxLjI1OSA1MTIgNTEyLjc0NiA0NjAuNTEzIDUxMi43NDYgMzk3VjExNUM1MTIuNzQ2IDUxLjQ4NzMgNDYxLjI1OSAwIDM5Ny43NDYgMFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl84OTNfMjU5OSkiLz4KPHBhdGggZD0iTTQxNy40MzYgMTU4LjI5MUM0MjguMDg0IDMwMi41MDcgMzM1LjM4MiAzNzAuNjcgMjUyLjI3NyAzNzcuOTM5QzE3NS4wMTQgMzg0LjY5NiAxMDIuMjg3IDMzNy4yMjEgOTUuOTA2NyAyNjQuMjc5QzkwLjY0MzYgMjA0LjAxNyAxMjcuODg5IDE3OC4zNjEgMTU3LjE1MiAxNzUuODA0QzE4Ny4yNDkgMTczLjE2NSAyMTIuNTQyIDE5My45MjEgMjE0LjczNiAyMTkuMDUyQzIxNi44NDkgMjQzLjIxMyAyMDEuNzczIDI1NC4yMTEgMTkxLjI4OCAyNTUuMTI2QzE4Mi45OTYgMjU1Ljg1MyAxNzIuNTY0IDI1MC44MTkgMTcxLjYyMiAyNDAuMDFDMTcwLjgxNCAyMzAuNzIyIDE3NC4zNDEgMjI5LjQ1NyAxNzMuNDc5IDIxOS41OUMxNzEuOTQ1IDIwMi4wMjQgMTU2LjYyNyAxOTkuOTc4IDE0OC4yNDEgMjAwLjcwNUMxMzguMDkyIDIwMS41OTQgMTE5LjY3OCAyMTMuNDM5IDEyMi4yNjIgMjQyLjk0NEMxMjQuODYgMjcyLjcwNSAxNTMuMzk2IDI5Ni4yMjEgMTkwLjgwMyAyOTIuOTVDMjMxLjE3MSAyODkuNDIzIDI1OS4yNzYgMjU3Ljk5MyAyNjEuMzkgMjEzLjkxQzI2MS4zNyAyMTEuNTc1IDI2MS44NjIgMjA5LjI2NCAyNjIuODMgMjA3LjEzOUwyNjIuODQzIDIwNy4wODZDMjYzLjI3OCAyMDYuMTYyIDI2My43ODcgMjA1LjI3NSAyNjQuMzY0IDIwNC40MzRDMjY1LjIyNiAyMDMuMTQyIDI2Ni4zMyAyMDEuNzE1IDI2Ny43NTYgMjAwLjE1M0MyNjcuNzcgMjAwLjExMyAyNjcuNzcgMjAwLjExMyAyNjcuNzk3IDIwMC4xMTNDMjY4LjgzMyAxOTguOTQyIDI3MC4wODUgMTk3LjY3NyAyNzEuNDk4IDE5Ni4zMTdDMjg5LjEzMiAxNzkuNjggMzUyLjYzOCAxNDAuNDQzIDQxMi42OTggMTUyLjg2N0M0MTMuOTY4IDE1My4xMzkgNDE1LjExNSAxNTMuODE0IDQxNS45NjkgMTU0Ljc5MkM0MTYuODIzIDE1NS43NyA0MTcuMzM3IDE1Ni45OTcgNDE3LjQzNiAxNTguMjkxWiIgZmlsbD0id2hpdGUiLz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfODkzXzI1OTkiIHgxPSI1MTIuNDQiIHkxPSI4Ni41MTkiIHgyPSIxOC4wMjE5IiB5Mj0iMjc5LjUwMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMENDNUZGIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwN0ZGRiIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzg5M18yNTk5Ij4KPHJlY3Qgd2lkdGg9IjUxMyIgaGVpZ2h0PSI1MTIiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg==';
        this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Loading;
        this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Loading;
        this.checkReadyInterval = null;
        this._checkPromise = null;
        this._updateWallet = ()=>__awaiter(this, void 0, void 0, function*() {
                var _a, _b;
                let state = this.state;
                let address = this.address;
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$imtoken$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportImToken"])()) {
                    this._wallet = {
                        ready: ((_a = window.tronWeb) === null || _a === void 0 ? void 0 : _a.ready) || false,
                        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                        tronWeb: window.tronWeb,
                        request: ()=>Promise.resolve(null)
                    };
                    address = ((_b = this._wallet.tronWeb.defaultAddress) === null || _b === void 0 ? void 0 : _b.base58) || null;
                    state = this._wallet.ready ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                    if (!this._wallet.ready) {
                        this.checkForWalletReady();
                    }
                } else {
                    this._wallet = null;
                    address = null;
                    state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound;
                }
                this.setAddress(address);
                this.setState(state);
            });
        const { checkTimeout = 2 * 1000, openUrlWhenWalletNotFound = true, openAppWithDeeplink = true } = config;
        if (typeof checkTimeout !== 'number') {
            throw new Error('[ImTokenAdapter] config.checkTimeout should be a number');
        }
        this.config = {
            checkTimeout,
            openUrlWhenWalletNotFound,
            openAppWithDeeplink
        };
        this._connecting = false;
        this._wallet = null;
        this._address = null;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
            this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
            this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound);
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$imtoken$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportImToken"])()) {
            this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
            this._updateWallet();
        } else {
            this._checkWallet().then(()=>{
                if (this.connected) {
                    this.emit('connect', this.address || '');
                }
            });
        }
    }
    get address() {
        return this._address;
    }
    get state() {
        return this._state;
    }
    get readyState() {
        return this._readyState;
    }
    get connecting() {
        return this._connecting;
    }
    /**
     * Get network information.
     * @returns {Network} Current network information.
     */ network() {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                yield this._checkWallet();
                if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                const wallet = this._wallet;
                if (!wallet || !wallet.tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                try {
                    return yield (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$tronlink$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getNetworkInfoByTronWeb"])(wallet.tronWeb);
                } catch (e) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletGetNetworkError"](e === null || e === void 0 ? void 0 : e.message, e);
                }
            } catch (e) {
                this.emit('error', e);
                throw e;
            }
        });
    }
    connect() {
        return __awaiter(this, void 0, void 0, function*() {
            var _a;
            try {
                this.checkIfOpenApp();
                if (this.connected || this.connecting) return;
                yield this._checkWallet();
                if (this.readyState === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound) {
                    if (this.config.openUrlWhenWalletNotFound !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInBrowser"])()) {
                        window.open(this.url, '_blank');
                    }
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
                }
                const wallet = this._wallet;
                const address = ((_a = wallet.tronWeb.defaultAddress) === null || _a === void 0 ? void 0 : _a.base58) || '';
                this.setAddress(address);
                this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected);
                this.emit('connect', this.address || '');
            } catch (error) {
                this.emit('error', error);
                throw error;
            } finally{
                this._connecting = false;
            }
        });
    }
    disconnect() {
        return __awaiter(this, void 0, void 0, function*() {
            if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) {
                return;
            }
            this.setAddress(null);
            this.setState(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect);
            this.emit('disconnect');
        });
    }
    signTransaction(transaction, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.sign(transaction, privateKey);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    multiSign(transaction, privateKey, permissionId) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.multiSign(transaction, privateKey, permissionId);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    signMessage(message, privateKey) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = yield this.checkAndGetWallet();
                try {
                    return yield wallet.tronWeb.trx.signMessageV2(message, privateKey);
                } catch (error) {
                    if (error instanceof Error || typeof error === 'object' && error.message) {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error.message, error);
                    } else if (typeof error === 'string') {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error, new Error(error));
                    } else {
                        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"]('Unknown error', error);
                    }
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    checkAndGetWallet() {
        return __awaiter(this, void 0, void 0, function*() {
            this.checkIfOpenApp();
            yield this._checkWallet();
            if (!this.connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            const wallet = this._wallet;
            if (!wallet || !wallet.tronWeb) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            return wallet;
        });
    }
    checkForWalletReady() {
        if (this.checkReadyInterval) {
            return;
        }
        let times = 0;
        const maxTimes = Math.floor(this.config.checkTimeout / 200);
        const check = ()=>__awaiter(this, void 0, void 0, function*() {
                if (this._wallet && this._wallet.ready) {
                    this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                    this.checkReadyInterval = null;
                    yield this._updateWallet();
                    this.emit('connect', this.address || '');
                } else if (times > maxTimes) {
                    this.checkReadyInterval && clearInterval(this.checkReadyInterval);
                    this.checkReadyInterval = null;
                } else {
                    times++;
                }
            });
        this.checkReadyInterval = setInterval(check, 200);
    }
    /**
     * check if wallet exists by interval, the promise only resolve when wallet detected or timeout
     * @returns if wallet exists
     */ _checkWallet() {
        if (this.readyState === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found) {
            return Promise.resolve(true);
        }
        if (this._checkPromise) {
            return this._checkPromise;
        }
        const interval = 100;
        const maxTimes = Math.floor(this.config.checkTimeout / interval);
        let times = 0, timer;
        this._checkPromise = new Promise((resolve)=>{
            const check = ()=>{
                times++;
                const isSupport = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$imtoken$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supportImToken"])();
                if (isSupport || times > maxTimes) {
                    timer && clearInterval(timer);
                    this._readyState = isSupport ? __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found : __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].NotFound;
                    this._updateWallet();
                    this.emit('readyStateChanged', this.readyState);
                    resolve(isSupport);
                }
            };
            timer = setInterval(check, interval);
            check();
        });
        return this._checkPromise;
    }
    checkIfOpenApp() {
        if (this.config.openAppWithDeeplink === false) {
            return;
        }
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$adapter$2d$imtoken$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openImTokenApp"])()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
        }
    }
    setAddress(address) {
        this._address = address;
    }
    setState(state) {
        const preState = this.state;
        if (state !== preState) {
            this._state = state;
            this.emit('stateChanged', state);
        }
    }
} //# sourceMappingURL=adapter.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/errors.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClientNotInitializedError",
    ()=>ClientNotInitializedError
]);
class ClientNotInitializedError extends Error {
    constructor(message = 'WalletConnect client is not initialized. Please call connect() first.'){
        super(message);
        this.name = 'ClientNotInitializedError';
        // Set the prototype explicitly.
        Object.setPrototypeOf(this, ClientNotInitializedError.prototype);
    }
} //# sourceMappingURL=errors.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NETWORK_MAP",
    ()=>NETWORK_MAP,
    "WalletConnectChainID",
    ()=>WalletConnectChainID,
    "mainnet",
    ()=>mainnet,
    "nileTestnet",
    ()=>nileTestnet,
    "shastaTestnet",
    ()=>shastaTestnet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$exports$2f$networks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@reown/appkit/dist/esm/exports/networks.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$src$2f$networks$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@reown/appkit/dist/esm/src/networks/utils.js [app-client] (ecmascript)");
;
var WalletConnectChainID;
(function(WalletConnectChainID) {
    WalletConnectChainID["Mainnet"] = "tron:0x2b6653dc";
    WalletConnectChainID["Shasta"] = "tron:0x94a9059e";
    WalletConnectChainID["Nile"] = "tron:0xcd8690dc";
})(WalletConnectChainID || (WalletConnectChainID = {}));
const mainnet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$src$2f$networks$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineChain"])({
    id: '0x2b6653dc',
    caipNetworkId: 'tron:0x2b6653dc',
    chainNamespace: 'tron',
    name: 'Tron Mainnet',
    nativeCurrency: {
        decimals: 6,
        name: 'TRX',
        symbol: 'TRX'
    },
    rpcUrls: {
        default: {
            http: [
                'https://api.trongrid.io/jsonrpc'
            ],
            webSocket: [
                ''
            ]
        }
    },
    blockExplorers: {
        default: {
            name: 'Tron BlockChain Explorer',
            url: 'https://tronscan.org/'
        }
    },
    contracts: {}
});
const nileTestnet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$src$2f$networks$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineChain"])({
    id: '0xcd8690dc',
    caipNetworkId: 'tron:0xcd8690dc',
    chainNamespace: 'tron',
    name: 'Tron Nile Testnet',
    nativeCurrency: {
        decimals: 6,
        name: 'TRX',
        symbol: 'TRX'
    },
    rpcUrls: {
        default: {
            http: [
                ''
            ],
            webSocket: [
                ''
            ]
        }
    },
    blockExplorers: {
        default: {
            name: 'Tron BlockChain Explorer',
            url: 'https://nile.tronscan.org/'
        }
    },
    contracts: {}
});
const shastaTestnet = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$src$2f$networks$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineChain"])({
    id: '0x94a9059e',
    caipNetworkId: 'tron:0x94a9059e',
    chainNamespace: 'tron',
    name: 'Tron Shasta Testnet',
    nativeCurrency: {
        decimals: 6,
        name: 'TRX',
        symbol: 'TRX'
    },
    rpcUrls: {
        default: {
            http: [
                ''
            ],
            webSocket: [
                ''
            ]
        }
    },
    blockExplorers: {
        default: {
            name: 'Tron BlockChain Explorer',
            url: 'https://shasta.tronscan.org/'
        }
    },
    contracts: {}
});
const NETWORK_MAP = new Map([
    [
        WalletConnectChainID.Mainnet,
        mainnet
    ],
    [
        WalletConnectChainID.Nile,
        nileTestnet
    ],
    [
        WalletConnectChainID.Shasta,
        shastaTestnet
    ]
]); //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/adapter.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletConnectMethods",
    ()=>WalletConnectMethods,
    "WalletConnectWallet",
    ()=>WalletConnectWallet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$exports$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@reown/appkit/dist/esm/exports/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$walletconnect$2f$universal$2d$provider$2f$dist$2f$index$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@walletconnect/universal-provider/dist/index.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$walletconnect$2f$utils$2f$dist$2f$index$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@walletconnect/utils/dist/index.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/utils.js [app-client] (ecmascript)");
;
;
;
;
;
var WalletConnectMethods;
(function(WalletConnectMethods) {
    WalletConnectMethods["signTransaction"] = "tron_signTransaction";
    WalletConnectMethods["signMessage"] = "tron_signMessage";
})(WalletConnectMethods || (WalletConnectMethods = {}));
const getConnectParams = (chainId, pairingTopic)=>({
        requiredNamespaces: {
            tron: {
                chains: [
                    chainId
                ],
                methods: [
                    WalletConnectMethods.signTransaction,
                    WalletConnectMethods.signMessage
                ],
                events: []
            }
        },
        pairingTopic: pairingTopic
    });
class WalletConnectWallet {
    constructor(config){
        this.providerPromise = null;
        this.eventListeners = new Map();
        this.sessionHandlers = {};
        this.modalStateUnsubscribers = [];
        this.eventUnsubscribers = [];
        // Cache subscription requests before AppKit is created
        this.pendingModalCallbacks = [];
        this.pendingEventCallbacks = [];
        this._options = config.options;
        this._network = config.network;
        this._config = config;
    }
    async getProvider() {
        if (this.provider) return this.provider;
        if (!this.providerPromise) {
            const projectId = this._options.projectId;
            if (!projectId) {
                throw new Error('[WalletConnectWallet] projectId is required to initialize UniversalProvider');
            }
            this.providerPromise = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$walletconnect$2f$universal$2d$provider$2f$dist$2f$index$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UniversalProvider"].init({
                projectId: projectId,
                logger: this._options?.logger,
                relayUrl: this._options?.relayUrl,
                metadata: this._options?.metadata
            }).catch((error)=>{
                // Reset providerPromise on failure to allow retry
                this.providerPromise = null;
                throw error;
            });
        }
        const provider = await this.providerPromise;
        this.provider = provider;
        this._client = provider.client;
        return provider;
    }
    extractAddressFromSession(session) {
        const accounts = Object.values(session.namespaces).flatMap((namespace)=>namespace.accounts);
        const account = accounts[0];
        if (!account) {
            throw new Error('[WalletConnectWallet] No accounts found in session');
        }
        // Account format: chainId:namespace:address (e.g., "tron:0x2b6653dc:Txxxxxxxxxxxxxxx")
        const address = account.split(':')[2];
        if (!address) {
            throw new Error(`[WalletConnectWallet] Invalid account format: ${account}`);
        }
        return address;
    }
    extractAllAddressesFromSession(session) {
        const accounts = Object.values(session.namespaces).flatMap((namespace)=>namespace.accounts);
        if (!accounts || accounts.length === 0) {
            return [];
        }
        // Account format: chainId:namespace:address (e.g., "tron:0x2b6653dc:Txxxxxxxxxxxxxxx")
        return accounts.map((account)=>account.split(':')[2]).filter((addr)=>!!addr);
    }
    emit(event, ...args) {
        this.eventListeners.get(event)?.forEach((listener)=>{
            try {
                listener(...args);
            } catch (error) {
                console.error(`[WalletConnectWallet] Error in ${event} listener:`, error);
            }
        });
    }
    on(event, listener) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, new Set());
        }
        this.eventListeners.get(event).add(listener);
        return ()=>this.off(event, listener);
    }
    off(event, listener) {
        this.eventListeners.get(event)?.delete(listener);
    }
    removeAllListeners(event) {
        if (event) {
            this.eventListeners.delete(event);
        } else {
            this.eventListeners.clear();
        }
    }
    setupSessionListeners() {
        if (!this._client || !this._session) return;
        const cleanup = ()=>{
            if (this._client) {
                this.sessionHandlers.update && this._client.off('session_update', this.sessionHandlers.update);
                this.sessionHandlers.delete && this._client.off('session_delete', this.sessionHandlers.delete);
            }
            this.sessionHandlers = {};
        };
        cleanup();
        this.sessionHandlers.update = ({ topic, params })=>{
            if (!this._session || this._session.topic !== topic) return;
            let updated;
            try {
                updated = this._client?.session.get(topic);
            } catch (_) {
                // Session was already removed; ignore late update
                return;
            }
            if (!updated) return;
            const oldAddresses = this.extractAllAddressesFromSession(this._session);
            this._session = {
                ...updated,
                namespaces: params?.namespaces || updated.namespaces
            };
            this.address = this.extractAddressFromSession(this._session);
            const newAddresses = this.extractAllAddressesFromSession(this._session);
            const addressesChanged = JSON.stringify(oldAddresses) !== JSON.stringify(newAddresses);
            if (addressesChanged) {
                this.emit('accountsChanged', newAddresses);
            }
        };
        this.sessionHandlers.delete = ({ topic })=>{
            if (this._session?.topic === topic) {
                this._session = undefined;
                this.address = undefined;
                this.emit('disconnect');
                cleanup();
            }
        };
        this._client.on('session_update', this.sessionHandlers.update);
        this._client.on('session_delete', this.sessionHandlers.delete);
    }
    setupModalListeners() {
        if (!this.appKit) return;
        // Clean up existing subscriptions
        while(this.modalStateUnsubscribers.length > 0){
            const unsubscribe = this.modalStateUnsubscribers.shift();
            unsubscribe();
        }
        // Clean up existing event subscriptions
        while(this.eventUnsubscribers.length > 0){
            const unsubscribe = this.eventUnsubscribers.shift();
            unsubscribe();
        }
        // Process cached modal state subscriptions
        while(this.pendingModalCallbacks.length > 0){
            const item = this.pendingModalCallbacks.shift();
            const unsubscribe = this.appKit.subscribeState(item.callback);
            this.modalStateUnsubscribers.push(unsubscribe);
            // Wire up the user's unsubscribe reference
            item.unsubscribeRef.fn = unsubscribe;
        }
        // Process cached event subscriptions
        while(this.pendingEventCallbacks.length > 0){
            const item = this.pendingEventCallbacks.shift();
            const unsubscribe = this.appKit.subscribeEvents(item.callback);
            this.eventUnsubscribers.push(unsubscribe);
            // Wire up the user's unsubscribe reference
            item.unsubscribeRef.fn = unsubscribe;
        }
    }
    async connect() {
        const provider = await this.getProvider();
        const client = provider.client;
        const sessions = client.find(getConnectParams(this._network)).filter((s)=>s.acknowledged);
        if (sessions.length) {
            // select last matching session
            this._session = sessions[sessions.length - 1];
            // We assign this variable only after we're sure we've received approval
            this._client = client;
            this.address = this.extractAddressFromSession(this._session);
            this.setupSessionListeners();
            const addresses = this.extractAllAddressesFromSession(this._session);
            this.emit('accountsChanged', addresses);
            return {
                address: this.address
            };
        } else {
            if (!this.appKit) {
                // Extract known configuration properties
                const { network, options, themeMode, themeVariables, allWallets, featuredWalletIds, includeWalletIds, excludeWalletIds, customWallets, enableAnalytics, debug, ...extraAppKitConfig // Spread any additional AppKit config
                 } = this._config;
                const selectedNetwork = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NETWORK_MAP"].get(this._network);
                this.appKit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$reown$2f$appkit$2f$dist$2f$esm$2f$exports$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAppKit"])({
                    projectId: this._options.projectId,
                    networks: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mainnet"],
                        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["nileTestnet"],
                        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shastaTestnet"]
                    ],
                    defaultNetwork: selectedNetwork,
                    themeMode,
                    themeVariables,
                    allWallets: allWallets ?? 'HIDE',
                    featuredWalletIds,
                    includeWalletIds,
                    excludeWalletIds,
                    customWallets,
                    enableAnalytics,
                    debug,
                    manualWCControl: true,
                    universalProvider: provider,
                    ...extraAppKitConfig // Spread extra config options
                });
                this.setupModalListeners();
            } // Auto-setup modal event listeners
            await this.appKit.open();
            try {
                let isConnected = false;
                let modalStateUnsubscribe;
                // Monitor modal close to abort connection if user closes it
                const connectPromise = provider.connect({
                    pairingTopic: undefined,
                    optionalNamespaces: getConnectParams(this._network).requiredNamespaces
                });
                // Create a promise that rejects when modal is closed by user (before connection completes)
                const modalClosePromise = new Promise((_, reject)=>{
                    let isModalOpen = true;
                    modalStateUnsubscribe = this.appKit.subscribeState((state)=>{
                        // Detect modal closing before connection is established
                        if (isModalOpen && !state.open && !isConnected) {
                            // Don't delete proposals - just reject to inform dApp
                            // If wallet confirms later, it will still work through session events
                            reject(new Error('User closed the connection modal'));
                        }
                        isModalOpen = state.open;
                    });
                });
                // Race between connection completing and modal being closed
                const session = await Promise.race([
                    connectPromise.then((result)=>{
                        isConnected = true; // Mark connection as successful
                        return result;
                    }),
                    modalClosePromise
                ]).finally(()=>{
                    // Clean up modal state subscription
                    modalStateUnsubscribe?.();
                });
                this._session = session;
                this._client = client;
                this.address = this.extractAddressFromSession(this._session);
                this.setupSessionListeners();
                const addresses = this.extractAllAddressesFromSession(this._session);
                this.emit('accountsChanged', addresses);
                return {
                    address: this.address
                };
            } catch (error) {
                throw error;
            } finally{
                await this.appKit?.close();
            }
        }
    }
    async disconnect() {
        try {
            // Clean up session handlers
            if (this._client) {
                this.sessionHandlers.update && this._client.off('session_update', this.sessionHandlers.update);
                this.sessionHandlers.delete && this._client.off('session_delete', this.sessionHandlers.delete);
                this.sessionHandlers = {};
            }
            // Cleanup modal listeners
            while(this.modalStateUnsubscribers.length > 0){
                const unsubscribe = this.modalStateUnsubscribers.shift();
                unsubscribe();
            }
            // Cleanup event subscriptions
            while(this.eventUnsubscribers.length > 0){
                const unsubscribe = this.eventUnsubscribers.shift();
                unsubscribe();
            }
            const reason = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$walletconnect$2f$utils$2f$dist$2f$index$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSdkError"])('USER_DISCONNECTED');
            const topic = this._session?.topic || this.provider?.session?.topic;
            if (!topic) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClientNotInitializedError"]();
            const client = this.provider?.client || this._client;
            if (!client) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClientNotInitializedError"]();
            await client.disconnect({
                topic,
                reason
            });
        } finally{
            // Always clean up session and address, even if disconnect fails
            this._session = undefined;
            this.address = undefined;
        }
    }
    get client() {
        if (this._client) return this._client;
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClientNotInitializedError"]();
    }
    async checkConnectStatus() {
        const provider = await this.getProvider();
        const client = provider.client;
        const sessions = client.find(getConnectParams(this._network)).filter((s)=>s.acknowledged);
        if (sessions.length) {
            // select last matching session
            this._session = sessions[sessions.length - 1];
            // We assign this variable only after we're sure we've received approval
            this._client = client;
            this.address = this.extractAddressFromSession(this._session);
            this.setupSessionListeners();
            const addresses = this.extractAllAddressesFromSession(this._session);
            this.emit('accountsChanged', addresses);
            return {
                address: this.address
            };
        } else {
            return {
                address: ''
            };
        }
    }
    async signTransaction(transaction) {
        if (this._client && this._session) {
            const sessionProperties = this._session.sessionProperties;
            const isV1Method = sessionProperties?.tron_method_version === 'v1';
            const result = await this._client.request({
                chainId: this._network,
                topic: this._session.topic,
                request: {
                    method: WalletConnectMethods.signTransaction,
                    params: isV1Method ? {
                        address: this.address,
                        transaction
                    } : {
                        address: this.address,
                        transaction: {
                            transaction
                        }
                    }
                }
            });
            return result?.result ? result.result : result;
        } else {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClientNotInitializedError"]();
        }
    }
    async signMessage(message) {
        if (this._client && this._session) {
            const { signature } = await this._client.request({
                chainId: this._network,
                topic: this._session.topic,
                request: {
                    method: WalletConnectMethods.signMessage,
                    params: {
                        address: this.address,
                        message
                    }
                }
            });
            return signature;
        } else {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ClientNotInitializedError"]();
        }
    }
    // ========== AppKit Method Pass-through ==========
    // The following methods expose AppKit functionality in manualWCControl mode.
    // Note: AppKit instance is created during the first connect() call.
    /**
     * Close the AppKit modal.
     * @throws {Error} If AppKit is not initialized
     */ async closeModal() {
        if (!this.appKit) {
            throw new Error('[WalletConnectWallet] AppKit not initialized. Please call connect() first.');
        }
        await this.appKit.close();
    }
    /**
     * Set the theme mode (light or dark).
     * @param mode - 'light' or 'dark'
     * @throws {Error} If AppKit is not initialized
     */ setThemeMode(mode) {
        if (!this.appKit) {
            throw new Error('[WalletConnectWallet] AppKit not initialized. Please call connect() first.');
        }
        this.appKit.setThemeMode(mode);
    }
    /**
     * Subscribe to AppKit modal state changes.
     * @param callback - Callback function called when state changes
     * @returns Unsubscribe function
     * @note Can be called before connect(). Subscription will be active after AppKit is initialized.
     */ subscribeModalState(callback) {
        if (!this.appKit) {
            // AppKit not created yet, cache the callback with an unsubscribe reference
            const unsubscribeRef = {};
            const item = {
                callback,
                unsubscribeRef
            };
            this.pendingModalCallbacks.push(item);
            // Return cleanup function that works both before and after AppKit initialization
            return ()=>{
                if (unsubscribeRef.fn) {
                    // AppKit already initialized, call the real unsubscribe
                    unsubscribeRef.fn();
                    // Remove from array
                    const index = this.modalStateUnsubscribers.indexOf(unsubscribeRef.fn);
                    if (index > -1) {
                        this.modalStateUnsubscribers.splice(index, 1);
                    }
                } else {
                    // AppKit not yet initialized, remove from pending
                    const index = this.pendingModalCallbacks.indexOf(item);
                    if (index > -1) {
                        this.pendingModalCallbacks.splice(index, 1);
                    }
                }
            };
        }
        // AppKit already exists, subscribe immediately
        const unsubscribe = this.appKit.subscribeState(callback);
        this.modalStateUnsubscribers.push(unsubscribe);
        return ()=>{
            unsubscribe();
            const index = this.modalStateUnsubscribers.indexOf(unsubscribe);
            if (index > -1) {
                this.modalStateUnsubscribers.splice(index, 1);
            }
        };
    }
    /**
     * Subscribe to all AppKit events.
     * @param callback - Callback function called on each event
     * @returns Unsubscribe function
     * @note Can be called before connect(). Subscription will be active after AppKit is initialized.
     */ subscribeEvents(callback) {
        if (!this.appKit) {
            // AppKit not created yet, cache the callback with an unsubscribe reference
            const unsubscribeRef = {};
            const item = {
                callback,
                unsubscribeRef
            };
            this.pendingEventCallbacks.push(item);
            // Return cleanup function that works both before and after AppKit initialization
            return ()=>{
                if (unsubscribeRef.fn) {
                    // AppKit already initialized, call the real unsubscribe
                    unsubscribeRef.fn();
                    // Remove from array
                    const index = this.eventUnsubscribers.indexOf(unsubscribeRef.fn);
                    if (index > -1) {
                        this.eventUnsubscribers.splice(index, 1);
                    }
                } else {
                    // AppKit not yet initialized, remove from pending
                    const index = this.pendingEventCallbacks.indexOf(item);
                    if (index > -1) {
                        this.pendingEventCallbacks.splice(index, 1);
                    }
                }
            };
        }
        // AppKit already exists, subscribe immediately
        const unsubscribe = this.appKit.subscribeEvents(callback);
        this.eventUnsubscribers.push(unsubscribe);
        return ()=>{
            unsubscribe();
            const index = this.eventUnsubscribers.indexOf(unsubscribe);
            if (index > -1) {
                this.eventUnsubscribers.splice(index, 1);
            }
        };
    }
} //# sourceMappingURL=adapter.js.map
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-adapter-walletconnect/lib/esm/adapter.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletConnectAdapter",
    ()=>WalletConnectAdapter,
    "WalletConnectWalletName",
    ()=>WalletConnectWalletName
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/adapter.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/errors.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/tronwallet-abstract-adapter/lib/esm/types.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/adapter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/@tronweb3/walletconnect-tron/lib/esm/utils.js [app-client] (ecmascript)");
var __awaiter = ("TURBOPACK compile-time value", void 0) && ("TURBOPACK compile-time value", void 0).__awaiter || function(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function(resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
;
;
;
const WalletConnectWalletName = 'WalletConnect';
const NETWORK = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$types$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChainNetwork"]);
const validThemeVariables = [
    '--w3m-font-family',
    '--w3m-accent',
    '--w3m-color-mix',
    '--w3m-color-mix-strength',
    '--w3m-font-size-master',
    '--w3m-border-radius-master',
    '--w3m-z-index',
    '--w3m-qr-color'
];
class WalletConnectAdapter extends __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Adapter"] {
    constructor(config){
        var _a, _b, _c, _d, _e;
        super();
        this.name = WalletConnectWalletName;
        this.url = 'https://walletconnect.org';
        this.icon = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJtNjEuNDM4NTQsOTQuMDAzOGM0OC45MTEyMywtNDcuODg4MTcgMTI4LjIxMTk5LC00Ny44ODgxNyAxNzcuMTIzMjEsMGw1Ljg4NjU1LDUuNzYzNDJjMi40NDU1NiwyLjM5NDQxIDIuNDQ1NTYsNi4yNzY1MSAwLDguNjcwOTJsLTIwLjEzNjcsMTkuNzE1NWMtMS4yMjI3OCwxLjE5NzIxIC0zLjIwNTMsMS4xOTcyMSAtNC40MjgwOCwwbC04LjEwMDU4LC03LjkzMTE1Yy0zNC4xMjE2OSwtMzMuNDA3OTggLTg5LjQ0Mzg5LC0zMy40MDc5OCAtMTIzLjU2NTU4LDBsLTguNjc1MDYsOC40OTM2MWMtMS4yMjI3OCwxLjE5NzIgLTMuMjA1MywxLjE5NzIgLTQuNDI4MDgsMGwtMjAuMTM2NjksLTE5LjcxNTVjLTIuNDQ1NTYsLTIuMzk0NDEgLTIuNDQ1NTYsLTYuMjc2NTIgMCwtOC42NzA5Mmw2LjQ2MTAxLC02LjMyNTg4em0yMTguNzY3OCw0MC43NzM3NWwxNy45MjE3LDE3LjU0Njg5YzIuNDQ1NTQsMi4zOTQ0IDIuNDQ1NTYsNi4yNzY0OCAwLjAwMDAzLDguNjcwODlsLTgwLjgxMDE3LDc5LjEyMTE0Yy0yLjQ0NTU1LDIuMzk0NDIgLTYuNDEwNTksMi4zOTQ0NSAtOC44NTYxNiwwLjAwMDA2Yy0wLjAwMDAxLC0wLjAwMDAxIC0wLjAwMDAzLC0wLjAwMDAyIC0wLjAwMDA0LC0wLjAwMDAzbC01Ny4zNTQxNCwtNTYuMTU0NThjLTAuNjExMzksLTAuNTk4NiAtMS42MDI2NSwtMC41OTg2IC0yLjIxNDA0LDBjMCwwLjAwMDAxIC0wLjAwMDAxLDAuMDAwMDEgLTAuMDAwMDEsMC4wMDAwMmwtNTcuMzUyOTIsNTYuMTU0NTNjLTIuNDQ1NTQsMi4zOTQ0MyAtNi40MTA1OCwyLjM5NDQ3IC04Ljg1NjE2LDAuMDAwMDhjLTAuMDAwMDIsLTAuMDAwMDEgLTAuMDAwMDMsLTAuMDAwMDIgLTAuMDAwMDUsLTAuMDAwMDRsLTgwLjgxMjQyLC03OS4xMjIxOWMtMi40NDU1NiwtMi4zOTQ0IC0yLjQ0NTU2LC02LjI3NjUxIDAsLTguNjcwOTFsMTcuOTIxNzMsLTE3LjU0Njg3YzIuNDQ1NTYsLTIuMzk0NDEgNi40MTA2LC0yLjM5NDQxIDguODU2MTYsMGw1Ny4zNTQ5OCw1Ni4xNTUzNWMwLjYxMTM5LDAuNTk4NjEgMS42MDI2NSwwLjU5ODYxIDIuMjE0MDQsMGMwLjAwMDAxLDAgMC4wMDAwMiwtMC4wMDAwMSAwLjAwMDAzLC0wLjAwMDAybDU3LjM1MjEsLTU2LjE1NTMzYzIuNDQ1NSwtMi4zOTQ0NyA2LjQxMDU0LC0yLjM5NDU2IDguODU2MTYsLTAuMDAwMmMwLjAwMDAzLDAuMDAwMDMgMC4wMDAwNywwLjAwMDA3IDAuMDAwMSwwLjAwMDFsNTcuMzU0OSw1Ni4xNTU0M2MwLjYxMTM5LDAuNTk4NiAxLjYwMjY1LDAuNTk4NiAyLjIxNDA0LDBsNTcuMzUzOTgsLTU2LjE1NDMyYzIuNDQ1NTYsLTIuMzk0NDEgNi40MTA2LC0yLjM5NDQxIDguODU2MTYsMHoiIGZpbGw9IiMzYjk5ZmMiIGlkPSJzdmdfMSIvPjwvc3ZnPg==';
        this._readyState = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WalletReadyState"].Found;
        this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
        this._disconnected = ()=>{
            const wallet = this._wallet;
            if (wallet) {
                wallet.off('disconnected', this._disconnected);
                wallet.off('accountsChanged', this._accountsChanged);
                this._address = null;
                this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                this.emit('disconnect');
                this.emit('stateChanged', this._state);
            }
        };
        this._accountsChanged = (curAddr)=>{
            const preAddress = this.address;
            this._address = (curAddr === null || curAddr === void 0 ? void 0 : curAddr[0]) || '';
            this.emit('accountsChanged', this.address || '', preAddress || '');
        };
        config = Object.assign({}, config);
        if (!config || typeof config !== 'object') {
            throw new Error(`[WalletconnectAdapter] config is required.`);
        }
        if (!config.network) {
            console.error(`[WalletconnectAdapter] config.network must be one of ${NETWORK.join()} or a chainID such as 0x2b6653dc. Use Nile network instead.`);
            config.network = 'Nile';
        }
        if (!config.options) {
            throw new Error(`[WalletconnectAdapter] config.options is required.`);
        }
        const themeVariables = {};
        if ((_a = config.web3ModalConfig) === null || _a === void 0 ? void 0 : _a.themeVariables) {
            Object.entries(config.web3ModalConfig.themeVariables).forEach(([k, v])=>{
                const w3mKey = k.replace('--wcm-', '--w3m-');
                if (validThemeVariables.includes(w3mKey)) {
                    // @ts-ignore
                    themeVariables[w3mKey] = v;
                }
            });
        }
        config.themeMode = config.themeMode || ((_b = config.web3ModalConfig) === null || _b === void 0 ? void 0 : _b.themeMode);
        config.themeVariables = config.themeVariables || themeVariables;
        config.featuredWalletIds = config.featuredWalletIds || (((_c = config.web3ModalConfig) === null || _c === void 0 ? void 0 : _c.explorerRecommendedWalletIds) === 'NONE' ? undefined : (_d = config.web3ModalConfig) === null || _d === void 0 ? void 0 : _d.explorerRecommendedWalletIds);
        config.privacyPolicyUrl = config.privacyPolicyUrl || ((_e = config.web3ModalConfig) === null || _e === void 0 ? void 0 : _e.privacyPolicyUrl);
        Reflect.deleteProperty(config, 'web3ModalConfig');
        this._connecting = false;
        this._wallet = null;
        this._address = null;
        this._config = config;
    }
    get address() {
        return this._address;
    }
    get readyState() {
        return this._readyState;
    }
    get state() {
        return this._state;
    }
    /**
     * Currently unused for WalletConnectAdapter.
     */ get connecting() {
        return this._connecting;
    }
    connect() {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                if (this.connected) return;
                if (this.state === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletNotFoundError"]();
                this._connecting = true;
                let address = '';
                try {
                    if (!this._wallet) {
                        this._wallet = new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectWallet"](Object.assign(Object.assign({}, this._config), {
                            network: __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$walletconnect$2d$tron$2f$lib$2f$esm$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectChainID"][this._config.network] || `tron:${this._config.network}`
                        }));
                    }
                    ({ address } = yield this._wallet.connect());
                } catch (error) {
                    if (error.message === 'User closed the connection modal') throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletWindowClosedError"]();
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletConnectionError"](error === null || error === void 0 ? void 0 : error.message, error);
                }
                this._wallet.on('disconnect', this._disconnected);
                this._wallet.on('accountsChanged', this._accountsChanged);
                this._address = address || '';
                this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected;
                this.emit('stateChanged', this._state);
                this.emit('connect', address);
            } catch (error) {
                this.emit('error', error);
                throw error;
            } finally{
            // this._connecting = false;
            }
        });
    }
    disconnect() {
        return __awaiter(this, void 0, void 0, function*() {
            if (this.state === __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].NotFound || !this.connected) {
                return;
            }
            const wallet = this._wallet;
            if (wallet) {
                wallet.off('disconnect', this._disconnected);
                wallet.off('accountsChanged', this._accountsChanged);
                this._address = null;
                try {
                    yield wallet.disconnect();
                } catch (error) {
                    this.emit('error', new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectionError"](error === null || error === void 0 ? void 0 : error.message, error));
                }
            }
            this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
            this.emit('disconnect');
            this.emit('stateChanged', this._state);
        });
    }
    signTransaction(transaction) {
        return __awaiter(this, void 0, void 0, function*() {
            if (this.state !== __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Connected) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
            try {
                const wallet = this._wallet;
                if (!wallet) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                try {
                    return yield wallet.signTransaction(transaction);
                } catch (error) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignTransactionError"](error === null || error === void 0 ? void 0 : error.message, error);
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    signMessage(message) {
        return __awaiter(this, void 0, void 0, function*() {
            try {
                const wallet = this._wallet;
                if (!wallet) throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletDisconnectedError"]();
                try {
                    return yield wallet.signMessage(message);
                } catch (error) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$errors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSignMessageError"](error === null || error === void 0 ? void 0 : error.message, error);
                }
            } catch (error) {
                this.emit('error', error);
                throw error;
            }
        });
    }
    /**
     * Get WalletConnect connection status.
     * Address is not empty if the WalletConnectWallet is connected.
     * @returns {object} status
     * @property {string} status.address - connected address
     */ getConnectionStatus() {
        return __awaiter(this, void 0, void 0, function*() {
            if (!this._wallet || !this.connected) {
                return {
                    address: ''
                };
            }
            try {
                return yield this._wallet.checkConnectStatus();
            } catch (e) {
                this._address = null;
                this._state = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f40$tronweb3$2f$tronwallet$2d$abstract$2d$adapter$2f$lib$2f$esm$2f$adapter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["AdapterState"].Disconnect;
                return {
                    address: ''
                };
            }
        });
    }
} //# sourceMappingURL=adapter.js.map
}),
]);

//# sourceMappingURL=b4484_%40tronweb3_f132a6d2._.js.map