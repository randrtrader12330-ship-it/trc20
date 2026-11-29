module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/app/api/wallet/scan/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/drainerS/TRC20-DrainerBy-Flasher/TRON_DRAINER_MANUAL/TRON-WORKING/node_modules/next/server.js [app-route] (ecmascript)");
;
const TRONGRID_API = 'https://api.trongrid.io';
const USDT_CONTRACT = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
const USDC_CONTRACT = 'TEkxiTehnzSmSe2XqrBj4w32RUN966rdz8';
function convertAddressToHex(base58Address) {
    const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    try {
        let decoded = 0n;
        for (const char of base58Address){
            const index = alphabet.indexOf(char);
            if (index === -1) {
                throw new Error('Invalid base58 address');
            }
            decoded = decoded * 58n + BigInt(index);
        }
        let hex = decoded.toString(16);
        hex = hex.slice(0, -8);
        while(hex.length < 42){
            hex = '0' + hex;
        }
        return hex;
    } catch  {
        return base58Address;
    }
}
async function POST(request) {
    try {
        const { address } = await request.json();
        if (!address) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Address required'
            }, {
                status: 400
            });
        }
        const [accountResponse, usdtResponse, usdcResponse] = await Promise.all([
            fetch(`${TRONGRID_API}/v1/accounts/${address}`),
            fetch(`${TRONGRID_API}/wallet/triggerconstantcontract`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    owner_address: convertAddressToHex(address),
                    contract_address: convertAddressToHex(USDT_CONTRACT),
                    function_selector: 'balanceOf(address)',
                    parameter: convertAddressToHex(address).substring(2).padStart(64, '0')
                })
            }),
            fetch(`${TRONGRID_API}/wallet/triggerconstantcontract`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    owner_address: convertAddressToHex(address),
                    contract_address: convertAddressToHex(USDC_CONTRACT),
                    function_selector: 'balanceOf(address)',
                    parameter: convertAddressToHex(address).substring(2).padStart(64, '0')
                })
            })
        ]);
        const accountData = await accountResponse.json();
        const usdtData = await usdtResponse.json();
        const usdcData = await usdcResponse.json();
        let trxBalance = 0;
        if (accountData.data && accountData.data[0]) {
            trxBalance = (accountData.data[0].balance || 0) / 1_000_000;
        }
        let usdtBalance = 0;
        if (usdtData.constant_result && usdtData.constant_result[0]) {
            const balanceHex = usdtData.constant_result[0];
            const balanceSun = parseInt(balanceHex, 16);
            usdtBalance = balanceSun / 1_000_000;
        }
        let usdcBalance = 0;
        if (usdcData.constant_result && usdcData.constant_result[0]) {
            const balanceHex = usdcData.constant_result[0];
            const balanceSun = parseInt(balanceHex, 16);
            usdcBalance = balanceSun / 1_000_000;
        }
        let trxPrice = 0.28;
        try {
            const priceResponse = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=tron&vs_currencies=usd');
            const priceData = await priceResponse.json();
            trxPrice = priceData.tron?.usd || 0.28;
        } catch  {}
        const result = {
            address,
            balances: {
                trx: trxBalance,
                usdt: usdtBalance,
                usdc: usdcBalance
            },
            values: {
                trx: trxBalance * trxPrice,
                usdt: usdtBalance * 1.0,
                usdc: usdcBalance * 1.0,
                total: trxBalance * trxPrice + usdtBalance * 1.0 + usdcBalance * 1.0
            }
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$drainerS$2f$TRC20$2d$DrainerBy$2d$Flasher$2f$TRON_DRAINER_MANUAL$2f$TRON$2d$WORKING$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to scan wallet'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__70b5bb04._.js.map