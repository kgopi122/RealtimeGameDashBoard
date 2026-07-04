package com.gaming.leaderboard;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "kabaddi_raiders")
public class KabaddiRaider {
    @Id
    private String id;
    private String orgId;
    private String format;
    private String playerId;
    private int raidPoints;
    private int successfulRaids;
    private int totalRaids;
    private double raidStrikeRate;
    private long lastUpdatedTimestamp;

    public void calculateStrikeRate() {
        this.raidStrikeRate = (totalRaids > 0) ? (successfulRaids * 100.0) / totalRaids : 0.0;
    }
}
