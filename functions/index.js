const admin = require("firebase-admin");
const functions = require("firebase-functions/v1")
admin.initializeApp();

process.env.FIREBASE_APP_CHECK_EMULATOR_TOKEN = "true";

// Test callable function
exports.createPaymentOrder = functions.https.onCall(async (data, context) => {
    // The check fails here because context.auth is null
    if (!context.auth) {
        throw new functions.https.HttpsError(
            "unauthenticated", "User is not authenticated.",
        );
    }
    // Function logic follows...
    return { status: "success" };
});