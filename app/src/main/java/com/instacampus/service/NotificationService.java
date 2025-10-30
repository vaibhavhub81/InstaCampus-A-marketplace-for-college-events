package com.instacampus.service;

import com.instacampus.model.Notification;
import com.instacampus.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    @Autowired
    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    // Create
    public Notification createNotification(Notification notification) {
        return notificationRepository.save(notification);
    }

    // Read
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
    }

    // Update
    public Notification updateNotification(Long id, Notification updatedNotification) {
        Notification notification = getNotificationById(id);
        notification.setMessage(updatedNotification.getMessage());
        notification.setUserId(updatedNotification.getUserId());
        notification.setRead(updatedNotification.isRead());
        return notificationRepository.save(notification);
    }

    // Delete
    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }
}
