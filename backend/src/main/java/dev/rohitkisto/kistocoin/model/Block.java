package dev.rohitkisto.kistocoin.model;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import dev.rohitkisto.kistocoin.util.Sha256Util;

public class Block {
    private final String previousHash;
    private final long timestamp;
    
    private List<Transaction> transactions;
    private int height;
    private int nonce;
    private String hash;
    private String miner;

    public Block(String previousHash, List<Transaction> transactions, int height) {
        this.previousHash = previousHash;
        this.timestamp = Instant.now().toEpochMilli();

        this.nonce = 0;
        this.transactions = new ArrayList<>(transactions);
        this.height = height;
        this.hash = calculateHash();

        if(this.height == 0) {
            this.miner = "Genesis";
        }
    }

    public String calculateHash() {
        return Sha256Util.sha256(previousHash + Long.toString(timestamp) + Integer.toString(nonce));
    }

    public void mineBlock(int difficulty, String minerAddress) {
        String target = "0".repeat(difficulty);
        while(!hash.substring(0, difficulty).equals(target)) {
            nonce++;
            hash = calculateHash();
        }

        this.miner = minerAddress;
    }

    public boolean hasValidTransactions() {
        for(Transaction tx : transactions) {
            if(!tx.verifySignature()) {
                return false;
            }
        }

        return true;
    }

    public int getHeight() {
        return height;
    }

    public String getHash() {
        return hash;
    }

    public String getPreviousHash() {
        return previousHash;
    }

    public List<Transaction> getTransactions() {
        return transactions;
    }

    public long getTimestamp() {
        return timestamp;
    }

    public int getNonce() {
        return nonce;
    }

    public String getMiner() {
        return miner;
    }
}
