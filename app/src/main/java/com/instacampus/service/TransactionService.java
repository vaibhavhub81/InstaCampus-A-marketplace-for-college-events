package com.instacampus.service;

import com.instacampus.model.Transaction;
import com.instacampus.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    @Autowired
    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // Create
    public Transaction createTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    // Read
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public Transaction getTransactionById(Long id) {
        return transactionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
    }

    // Update
    public Transaction updateTransaction(Long id, Transaction updatedTransaction) {
        Transaction transaction = getTransactionById(id);
        transaction.setBookingId(updatedTransaction.getBookingId());
        transaction.setAmount(updatedTransaction.getAmount());
        transaction.setStatus(updatedTransaction.getStatus());
        return transactionRepository.save(transaction);
    }

    // Delete
    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }
}
