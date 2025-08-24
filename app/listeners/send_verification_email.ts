import EmailService from "#services/email_service";
import SmsService from "#services/sms_service";
import { UserRegisteredEvent } from "../../types/events.js"

export default class SendVerificationEmail {
   async handle(data: UserRegisteredEvent) {
        // Normalize to array
        const channels = Array.isArray(data.type) ? data.type : [data.type];
        const uniqueChannels = new Set(channels);

        // Collect all send operations
        const tasks: Promise<any>[] = [];

        for (const channel of uniqueChannels) {
            if (channel === 'email' || channel === 'both') {
                tasks.push(EmailService.sendVerificationEmail(data.user, data.otp));
            }

            if ((channel === 'phone' || channel === 'both') && (data.user as any).phone) {
                tasks.push(SmsService.sendOtp((data.user as any).phone, data.otp));
            }
        }

        // Run all in parallel
        await Promise.all(tasks);
    }
}