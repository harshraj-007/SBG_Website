import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { connectDB } from "@/lib/mongodb";
import Committee from "@/models/Committee";

function getAdminAuth() {
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!projectId || !clientEmail || !privateKey) {
        throw new Error("Please define FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.");
    }

    const app = getApps().length
        ? getApps()[0]
        : initializeApp({
            credential: cert({
                projectId,
                clientEmail,
                privateKey,
            }),
        });

    return getAuth(app);
}

export async function verifyFirebaseToken(idToken: string) {
    try {
        const decodedToken = await getAdminAuth().verifyIdToken(idToken);
        return {
            uid: decodedToken.uid,
            email: decodedToken.email,
            emailVerified: decodedToken.email_verified,
        };
    } catch {
        throw new Error('Invalid or expired token');
    }
}

export async function isAuthorizedUser(email: string | undefined): Promise<boolean> {
    if (!email) return false;
    if (email === process.env.SBG_EMAIL) return true;

    await connectDB();
    const committee = await Committee.findOne({ email });
    return !!committee;
}
