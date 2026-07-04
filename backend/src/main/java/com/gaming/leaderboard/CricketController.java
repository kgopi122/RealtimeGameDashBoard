package com.gaming.leaderboard;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cricket")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class CricketController {

    private final CricketLeaderboardEngine engine;

    @PostMapping("/batsman/update")
    public ResponseEntity<Void> updateBatsman(@RequestBody CricketBatsmanUpdateDTO dto) {
        engine.updateBatsman(dto.getOrgId(), dto.getFormat(), dto.getPlayerId(), dto.getRunsToAdd(), dto.getBallsFacedToAdd(), dto.isDummy());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/bowler/update")
    public ResponseEntity<Void> updateBowler(@RequestBody CricketBowlerUpdateDTO dto) {
        engine.updateBowler(dto.getOrgId(), dto.getFormat(), dto.getPlayerId(), dto.getWicketsToAdd(), dto.getRunsConcededToAdd(), dto.getBallsDeliveredToAdd(), dto.isDummy());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/batsman/top")
    public ResponseEntity<List<CricketBatsman>> getTopBatsmen(
            @RequestParam String orgId,
            @RequestParam String format,
            @RequestParam(defaultValue = "10") int n) {
        List<CricketBatsman> top = engine.getTopBatsmen(orgId, format, n);
        return ResponseEntity.ok(top);
    }

    @GetMapping("/bowler/top")
    public ResponseEntity<List<CricketBowler>> getTopBowlers(
            @RequestParam String orgId,
            @RequestParam String format,
            @RequestParam(defaultValue = "10") int n) {
        List<CricketBowler> top = engine.getTopBowlers(orgId, format, n);
        return ResponseEntity.ok(top);
    }
}
