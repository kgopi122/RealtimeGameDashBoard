package com.gaming.leaderboard;

import lombok.Data;

@Data
public class KabaddiRaiderUpdateDTO {
    private String orgId;
    private String format;
    private String playerId;
    private int raidPointsToAdd;
    private int successfulRaidsToAdd;
    private int totalRaidsToAdd;
    private boolean isDummy;
}
