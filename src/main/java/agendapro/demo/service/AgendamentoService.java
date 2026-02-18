package agendapro.demo.service;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import agendapro.demo.model.Agendamento;
import agendapro.demo.repository.AgendamentoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AgendamentoService {
    private final AgendamentoRepository repository;

    public AgendamentoService(AgendamentoRepository repository) {
        this.repository = repository;
    }

    public Agendamento criar(Agendamento agendamento) {
        if (repository.existsByDataAndHora(agendamento.getData(), agendamento.getHora())) {
            throw new RuntimeException(
                    "Horário já agendado para " + agendamento.getData() + " às " + agendamento.getHora());
        }
        return repository.save(agendamento);
    }

    public List<Agendamento> listar() {
        return repository.findAll();
    }

    public void deletar(Long id) {
        repository.deleteById(id);
    }

    public Agendamento salvar(Agendamento agendamento) {
        if (repository.existsByDataAndHora(agendamento.getData(), agendamento.getHora())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Horário já agendado para " + agendamento.getData() + " às " + agendamento.getHora());
        }
        return repository.save(agendamento);
    }

}
