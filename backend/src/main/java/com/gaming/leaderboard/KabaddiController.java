package com.gaming.leaderboard;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kabaddi")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class KabaddiController {

    private final KabaddiLeaderboardEngine engine;

    @PostMapping("/raider/update")
    public ResponseEntity<Void> updateRaider(@RequestBody KabaddiRaiderUpdateDTO dto) {
        engine.updateRaider(dto.getOrgId(), dto.getFormat(), dto.getPlayerId(), dto.getRaidPointsToAdd(), dto.getSuccessfulRaidsToAdd(), dto.getTotalRaidsToAdd(), dto.isDummy());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/defender/update")
    public ResponseEntity<Void> updateDefender(@RequestBody KabaddiDefenderUpdateDTO dto) {
        engine.updateDefender(dto.getOrgId(), dto.getFormat(), dto.getPlayerId(), dto.getTacklePointsToAdd(), dto.getSuccessfulTacklesToAdd(), dto.getSuperTacklesToAdd(), dto.isDummy());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/raider/top")
    public ResponseEntity<List<KabaddiRaider>> getTopRaiders(
            @RequestParam String orgId,
            @RequestParam String format,
            @RequestParam(defaultValue = "10") int n) {
        List<KabaddiRaider> top = engine.getTopRaiders(orgId, format, n);
        return ResponseEntity.ok(top);
    }

    @GetMapping("/defender/top")
    public ResponseEntity<List<KabaddiDefender>> getTopDefenders(
            @RequestParam String orgId,
            @RequestParam String format,
            @RequestParam(defaultValue = "10") int n) {
        List<KabaddiDefender> top = engine.getTopDefenders(orgId, format, n);
        return ResponseEntity.ok(top);
    }
}
