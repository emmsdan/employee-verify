export default class EmailService {
  static async send(to: string, subject: string, body: string) {
    // TODO: Integrate with real email provider
    console.log(`[EMAIL] To: ${to} | Subject: ${subject} | Body: ${body}`)
  }
}
