import EmailService from "#services/email_service";
import SmsService from "#services/sms_service";
import { UserChangedPasswordEvent, UserRegisteredEvent } from "../../types/events.js"

export default class SendVerificationEmail {
    getChannels(type:UserRegisteredEvent['type'] ){
        const channels = Array.isArray(type) ? type : [type];
        return new Set(channels);
    }
   async handle(data: UserRegisteredEvent) {
        const channels = this.getChannels(data.type)
        // Collect all send operations
        const tasks: Promise<any>[] = [];

        for (const channel of channels) {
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

    async changePassword(data: UserChangedPasswordEvent){
        const channels = this.getChannels(data.type ?? 'email')
        const tasks: Promise<any>[] = [];
        for (const channel of channels) {
            if (channel === 'email' || channel === 'both') {
                tasks.push(EmailService.changePassword(data.user));
            }
        }
        await Promise.all(tasks);
    }
}