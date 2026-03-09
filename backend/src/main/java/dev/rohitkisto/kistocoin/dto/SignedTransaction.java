package dev.rohitkisto.kistocoin.dto;

import dev.rohitkisto.kistocoin.model.Transaction;

public class SignedTransaction {
    private String from;
    private String to;
    private long amount;
    private long timestamp;
    private String signature;

    public Transaction toTransaction() {
        return new Transaction(from, to, amount, timestamp, signature);
    }

    public String getFrom() {
        return from;
    }

    public void setFrom(String from) {
        this.from = from;
    }

    public String getTo() {
        return to;
    }

    public void setTo(String to) {
        this.to = to;
    }

    public long getAmount() {
        return amount;
    }

    public void setAmount(long amount) {
        this.amount = amount;
    }

    public long getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(long timestamp) {
        this.timestamp = timestamp;
    }

    public String getSignature() {
        return signature;
    }

    public void setSignature(String signature) {
        this.signature = signature;
    }
}
