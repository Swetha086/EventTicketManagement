package com.example.Task8.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Task8.Model.EventTicket;

public interface EventTicketRepository extends JpaRepository<EventTicket, Long> {

}
