import * as React from "react";
import { type ModEntry } from "../Types.ts";
import { Box, Card, CardActionArea, CardContent, CardMedia, Typography } from "@mui/material";
import {getModrinthDownloads} from "../apis/ApiProvider.ts";
import {useEffect, useState} from "react";

export default function ModEntryCard({ entry }: { entry: ModEntry }): React.JSX.Element {
    const [downloads, setDownloads] = useState(0);

    useEffect((): void => {
        const loadDownloads: () => Promise<void> = async (): Promise<void> => {
            try {
                setDownloads(await getModrinthDownloads(entry.modrinthSlug));
            } catch (e) {
                console.error(e);
            }
        }
        void loadDownloads();
    }, [entry.modrinthSlug]);

    return (
        <Box
            sx={{
                perspective: 1200,
                width: "100%",
                height: 320,
                "&:hover .flipInner, &:focus-within .flipInner": {
                    transform: "rotateY(180deg)",
                },
            }}
        >
            <Box
                className="flipInner"
                sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transformStyle: "preserve-3d",
                    transition: "transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                }}
            >
                {/* Front */}
                <Card
                    variant="outlined"
                    sx={{
                        position: "absolute",
                        inset: 0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <CardActionArea sx={{ height: "100%" }}>
                        <CardMedia
                            component="img"
                            image={entry.logo}
                            alt={`${entry.name} logo`}
                            sx={{ height: 140, objectFit: "contain" }}
                        />
                        <CardContent>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                {entry.name}
                            </Typography>
                            <Typography>{entry.description}</Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>

                {/* Back */}
                <Card
                    variant="outlined"
                    sx={{
                        position: "absolute",
                        inset: 0,
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <CardContent sx={{ flex: 1, display: "grid", alignContent: "center", gap: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 800 }}>
                            {entry.name}
                        </Typography>

                        <Typography color="text.secondary">
                            Modrinth Downloads: {downloads.toLocaleString()}
                        </Typography>

                        {/* Example: reuse description or add fields from entry */}
                        <Typography sx={{ mt: 1 }}>{entry.description}</Typography>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}