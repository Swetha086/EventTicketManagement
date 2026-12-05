package com.example.Task8.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Task8.DAO.EventTicketDAO;
import com.example.Task8.Model.EventTicket;

@Service
public class EventTicketService {

    public final EventTicketDAO dao;

    public EventTicketService(EventTicketDAO dao) {
        this.dao = dao;
    }

    public EventTicket addTicket(EventTicket ticket) {
        return dao.saveTicket(ticket);
    }

    public List<EventTicket> getAllTickets() {
        return dao.getAllTickets();
    }

    public EventTicket getTicketById(Long id) {
        return dao.getTicketById(id);
    }

    public EventTicket updateTicket(EventTicket ticket, Long id) {
        return dao.updateTicket(ticket, id);
    }

    public void deleteTicket(Long id) {
        dao.deleteTicket(id);
    }
}
