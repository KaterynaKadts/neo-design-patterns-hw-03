import { PaymentContext } from "./app/PaymentContext";
import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";
import { PaymentProviderFactory } from "./core/PaymentProviderFactory";

const providerName = process.argv[2]?.toLowerCase();

let factory: PaymentProviderFactory;

switch (providerName) {
  case "stripe":
    factory = new StripeFactory();
    break;
  case "paypal":
    factory = new PaypalFactory();
    break;
  case "apple":
    factory = new AppleFactory();
    break;
  default:
    throw new Error("Please specify a valid provider: stripe, paypal, or apple. Example: npx ts-node src/main.ts stripe");
}

const paymentContext = new PaymentContext(factory);

const amount = 100;
const transactionId = Math.random().toString(36).substring(2, 8); // генерация случайного ID

paymentContext.processPayment(amount, transactionId);