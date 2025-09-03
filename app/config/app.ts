const pricePerCredit =500
const appConfig = {
    freeTimezoneSlots: 2,
    freeCredit: 5,
    feePerVerification: 2,
    minCreditPurchase: 1000,
    pricePerCredit,
    creditPackages: [
        {
            name: "Starter Pack",
            price: (pricePerCredit * 48) * 100,
            credits: 50,
            popular: false,
            id: 'starter_101'
        },
        {
            name: "Professional Pack",
            price: (pricePerCredit * 95) * 100,
            credits: 100,
            popular: true,
            savings: "5% savings",
            id: 'professional_102'
        },
        {
            name: "Premium Pack",
            price: (pricePerCredit * 510) * 100,
            credits: 600,
            id: 'premium_103',
            popular: false,
            savings: "17% savings"
        }
    ]
}

export default appConfig
