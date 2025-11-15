/* eslint-disable max-classes-per-file */

class Payment {
  status = 'pending'
  constructor(amount, recipient) {
    this.amount = amount
    this.recipient = recipient
  }
  process() {
    this.status = 'completed'
    return `Payment of $${this.amount} to ${this.recipient} completed`
  }
  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }
}

class CreditCardPayment extends Payment {
  status = 'pending'
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber
  }
  process() {
    const lastFour = this.cardNumber.slice(-4);
    const masked = `****${lastFour}`
    const baseMessage = super.process();
    return `${baseMessage} via Credit Card ${masked}`;

  }
  getDetails() {
    const lastFour = this.cardNumber.slice(-4);
    const masked = `****${lastFour}`
    const baseMessage = super.getDetails()
    return `${baseMessage} (Card: ${masked})`
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient)
    this.email = email
  }
  getEmail() {
    return this.email
  }
  process() {
    const baseMessage = super.process()
    return `${baseMessage} via PayPal (${this.email})`
  }
  getDetails() {
    const baseMessage = super.getDetails()
    return `${baseMessage} (PayPal: ${this.email})`
  }
}

const processPayments = (payments) => {
  let total = 0
  for (let i = 0; i < payments.length; i++) {
    console.log(payments[i].getDetails())
    console.log(payments[i].process())
    total += payments[i].amount
  }
  return total
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
