package com.devanshi.contact_dashboard_security.repository;

import com.devanshi.contact_dashboard_security.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
}