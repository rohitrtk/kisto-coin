package dev.rohitkisto.kistocoin.service;

import org.springframework.stereotype.Service;

import dev.rohitkisto.kistocoin.dto.SignedTransaction;
import dev.rohitkisto.kistocoin.model.Transaction;
import dev.rohitkisto.kistocoin.util.TransactionUtil;

@Service
public class TransactionService {
    private final BlockchainService blockchainService;

    public TransactionService(BlockchainService blockchainService) {
        this.blockchainService = blockchainService;
    }

    public boolean sendTransaction(SignedTransaction signedTransaction) {
        Transaction tx = signedTransaction.toTransaction();
        return blockchainService.addTransaction(tx);
    }

    public boolean verifyTransaction(SignedTransaction signedTransaction) {
        Transaction tx = signedTransaction.toTransaction();

        return TransactionUtil.verify(
            signedTransaction.getFrom(),
            signedTransaction.getSignature(),
            tx.getMessage()
        );
    }
}
