
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { getSubscriber } from "@/services/subscriber-service"
import { logger } from "@/lib/logger"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const email = credentials.email as string;
                logger.info({ msg: 'Auth attempt', email });

                // NOTE: In a real app, we would:
                // 1. Hash the password and compare it with the DB hash.
                // 2. THIS IS A DEMO: We are allowing any password for now to test the flow.

                let user = null
                try {
                    user = await getSubscriber(email)
                } catch (e) {
                    logger.error({ msg: "Auth error during subscriber lookup", error: e });
                    return null;
                }

                if (!user) {
                    logger.warn({ msg: 'Auth failed: User not found', email });
                    throw new Error("User not found.")
                }

                logger.info({ msg: 'Auth successful', userId: user.id });

                // return user object with their profile data
                return {
                    id: user.id,
                    name: `${user.firstName} ${user.lastName}`,
                    email: user.email,
                }
            },
        }),
    ],
})
