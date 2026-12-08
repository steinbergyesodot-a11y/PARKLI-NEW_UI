import { useRef } from "react";
import { CiCalendar, CiLocationOn, CiSearch } from "react-icons/ci";
import { Card, CardDescription } from "../../../components/primitives/Card";
import Button from "../../../components/primitives/Button";
import { LoadingIndicator } from "../../../components/primitives/LoadingIndicator";
import { IoCarOutline, IoChevronDown } from "react-icons/io5";
import type { CubsHomeGame } from "../../../lib/utils/cubsSchedual";

const VEHICLE_FILTER_OPTIONS = [
    "Any vehicle",
    "Compact / sedan",
    "Mid-size SUV",
    "Full-size SUV",
    "Pickup truck / large van",
] as const;

export type VehicleFilter = typeof VEHICLE_FILTER_OPTIONS[number];

function formatGameDate(game: CubsHomeGame) {
    return new Date(game.gameDate).toLocaleString("en-US", {
        timeZone: "America/Chicago",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    }) + " CT";
}


interface FilteringNAVProps {
    selectedGameDate: string | null;
    onSelectGameDate: (gameDate: string) => void;
    games: CubsHomeGame[];
    isLoading: boolean;
    selectedVehicle: VehicleFilter;
    onSelectVehicle: (vehicle: VehicleFilter) => void;
}

export function FilteringNAV({ selectedGameDate, onSelectGameDate, games, isLoading, selectedVehicle, onSelectVehicle }: FilteringNAVProps){
    const gameDropdownRef = useRef<HTMLDetailsElement>(null);
    const vehicleDropdownRef = useRef<HTMLDetailsElement>(null);
    const selectedGame = games.find((game) => game.gameDate.slice(0, 10) === selectedGameDate) ?? null;

    return(
        <Card className="flex h-auto min-h-20 w-full items-stretch">
            <div className="flex min-w-0 flex-1 items-center gap-3 border-r border-border-subtle px-4 py-3 sm:px-6">
                <CiLocationOn className="shrink-0 text-xl text-text-muted" />
                <div className="min-w-0">
                    <CardDescription className="font-semibold">WHERE TO?</CardDescription>
                    <p className="truncate text-sm">Wrigley Field, Chicago</p>
                </div>
            </div>
            <details ref={gameDropdownRef} onKeyDown={(event) => {
                if (event.key === "Escape" && gameDropdownRef.current) {
                    gameDropdownRef.current.open = false;
                    gameDropdownRef.current.querySelector("summary")?.focus();
                }
            }} className="group relative flex min-w-0 flex-1 border-r border-border-subtle px-4 py-3 sm:px-6">
                <summary className="flex w-full cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                    <CiCalendar className="shrink-0 text-xl text-text-muted" />
                    <div className="min-w-0">
                        <CardDescription className="font-semibold">CHOOSE YOUR GAME</CardDescription>
                        <p className="truncate text-sm text-text-muted" title={selectedGame ? `Cubs vs ${selectedGame.visitingTeam} - ${formatGameDate(selectedGame)}` : undefined}>
                            {selectedGame ? `vs ${selectedGame.visitingTeam} - ${formatGameDate(selectedGame)}` : "Select game"}
                        </p>
                    </div>
                    <IoChevronDown className="ml-auto shrink-0 text-text-muted transition-transform group-open:rotate-180" />
                </summary>
                <div className="absolute left-0 top-full z-20 mt-2 max-h-80 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-border-subtle bg-surface-base p-2 shadow-pop" aria-busy={isLoading}>
                    {isLoading ? (
                        <LoadingIndicator variant="inline" message="Loading games…" className="p-3 text-sm text-primary" />
                    ) : games.length === 0 ? (
                        <p role="status" className="p-3 text-sm text-text-muted">No home games available.</p>
                    ) : (
                        <ul aria-label="Cubs home games" className="space-y-1">
                            {games.map((game) => (
                                <li key={`${game.gameDate}-${game.visitingTeam}`}>
                                    <button
                                        type="button"
                                        aria-pressed={selectedGameDate === game.gameDate.slice(0, 10)}
                                        className="flex w-full flex-col gap-1 rounded-md p-3 text-left hover:bg-surface-subtle aria-pressed:bg-brand-50 focus-visible:outline-2 focus-visible:outline-primary"
                                        onClick={() => {
                                            onSelectGameDate(game.gameDate.slice(0, 10));
                                            if (gameDropdownRef.current) {
                                                gameDropdownRef.current.open = false;
                                                gameDropdownRef.current.querySelector("summary")?.focus();
                                            }
                                        }}
                                    >
                                        <span className="text-sm font-semibold">Cubs vs {game.visitingTeam}</span>
                                        <span className="text-sm text-text-muted">{formatGameDate(game)}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </details>
            <div className="relative flex min-w-0 flex-1 items-center gap-3 px-4 py-3 sm:px-6">
                <IoCarOutline className="shrink-0 text-xl text-text-muted" />
                <div className="min-w-0">
                    <CardDescription className="font-semibold">YOUR VEHICLE</CardDescription>
                <p className="truncate text-sm text-text-muted">{selectedVehicle}</p>
                </div>
                <details
                    ref={vehicleDropdownRef}
                    onKeyDown={(event) => {
                        if (event.key === "Escape" && vehicleDropdownRef.current) {
                            vehicleDropdownRef.current.open = false;
                            vehicleDropdownRef.current.querySelector("summary")?.focus();
                        }
                    }}
                    className="group relative ml-auto"
                >
                    <summary aria-label="Choose vehicle" className="flex cursor-pointer list-none rounded p-1 text-text-muted hover:bg-surface-subtle [&::-webkit-details-marker]:hidden">
                        <IoChevronDown className="transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="absolute right-0 top-full z-20 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-border-subtle bg-surface-base p-3 shadow-pop">
                        <p className="px-2 pb-1 text-sm font-semibold">What are you driving?</p>
                        <p className="px-2 pb-2 text-xs text-text-muted">We&rsquo;ll show spots that can fit it.</p>
                        <ul aria-label="Choose your vehicle" className="space-y-1">
                            {VEHICLE_FILTER_OPTIONS.map((vehicle) => (
                                <li key={vehicle}>
                                    <button
                                        type="button"
                                        aria-pressed={selectedVehicle === vehicle}
                                        className="w-full rounded-md px-2 py-2 text-left text-sm hover:bg-surface-subtle aria-pressed:bg-brand-50 aria-pressed:font-semibold focus-visible:outline-2 focus-visible:outline-primary"
                                        onClick={() => {
                                            onSelectVehicle(vehicle);
                                            if (vehicleDropdownRef.current) {
                                                vehicleDropdownRef.current.open = false;
                                                vehicleDropdownRef.current.querySelector("summary")?.focus();
                                            }
                                        }}
                                    >
                                        {vehicle}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </details>
                <Button className="ml-auto flex shrink-0 items-center gap-2">
                    <CiSearch className="shrink-0 text-lg" />
                    Find a spot
                </Button>
            </div>
        </Card>
    )
}