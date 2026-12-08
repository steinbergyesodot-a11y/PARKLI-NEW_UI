import { useEffect, useState } from "react";
import Button from "../../../components/primitives/Button";
import VerticalCardList from "../../../components/primitives/ScrollableList";
import { DrivewayCard } from "./DrivewayCard";
import { CiLocationOn } from "react-icons/ci";
import { GoFilter } from "react-icons/go";
import { FilteringNAV, type VehicleFilter } from "./FilteringNAV";
import { CardHeader } from "../../../components/primitives/Card";
import { LuLayoutGrid, LuList } from "react-icons/lu";
import { fetchCubsHomeGames, type CubsHomeGame } from "../../../lib/utils/cubsSchedual";
import { useGetAllDriveways } from "../hooks/useFindParking";
import { useFullScreenLoading } from "../../../context/useFullScreenLoading";
import { DrivewayMap } from "./DrivewayMap";
import { DrivewayFiltersPopover, type DrivewayFilters } from "./DrivewayFiltersPopover";

type DrivewaySortOrder = "recommended" | "price-low" | "price-high";

const VEHICLE_CAPACITY_ORDER = [
    "Compact / sedan",
    "Mid-size SUV",
    "Full-size SUV",
    "Pickup truck / large van",
] as const;

function canFitSelectedVehicle(
    drivewayCapacity: (typeof VEHICLE_CAPACITY_ORDER)[number] | "" | undefined,
    selectedVehicle: VehicleFilter
) {
    if (selectedVehicle === "Any vehicle") return true;
    if (!drivewayCapacity) return false;

    return VEHICLE_CAPACITY_ORDER.indexOf(drivewayCapacity) >= VEHICLE_CAPACITY_ORDER.indexOf(selectedVehicle);
}

export function FindParkingMain() {

    const {driveways, isLoading: isLoadingDriveways} = useGetAllDriveways();
    useFullScreenLoading(isLoadingDriveways, "Finding parking spots…");
    const [viewMode, setViewMode] = useState<"list" | "grid">("list");
    const [openDrivewayId, setOpenDrivewayId] = useState<string | null>(null);
    const [selectedGameDate, setSelectedGameDate] = useState<string | null>(null);
    const [games, setGames] = useState<CubsHomeGame[]>([]);
    const [selectedVehicle, setSelectedVehicle] = useState<VehicleFilter>("Any vehicle");
    const [isLoadingGames, setIsLoadingGames] = useState(true);
    const [filters, setFilters] = useState<DrivewayFilters>({ minPrice: null, maxPrice: null, maxWalk: null });
    const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
    const [sortOrder, setSortOrder] = useState<DrivewaySortOrder>("recommended");

    const filteredDriveways = driveways.filter((driveway) =>
        (filters.minPrice === null || driveway.price >= filters.minPrice) &&
        (filters.maxPrice === null || driveway.price <= filters.maxPrice) &&
        (filters.maxWalk === null || driveway.walk <= filters.maxWalk) &&
        canFitSelectedVehicle(driveway.largestFittingVehicle, selectedVehicle)
    );
    const sortedDriveways = [...filteredDriveways].sort((first, second) => {
        if (sortOrder === "price-low") return first.price - second.price;
        if (sortOrder === "price-high") return second.price - first.price;
        return 0;
    });

    useEffect(() => {
        let active = true;

        fetchCubsHomeGames({ season: "2027" }).then((homeGames) => {
            if (active) {
                setGames([...homeGames].sort((first, second) => Date.parse(first.gameDate) - Date.parse(second.gameDate)));
            }
        }).finally(() => {
            if (active) setIsLoadingGames(false);
        });

        return () => { active = false; };
    }, []);

    const drivewayCards = sortedDriveways.map((driveway) => (
        <DrivewayCard
            key={driveway._id}
            drivewayId={driveway._id}
            drivewayImage={driveway.images[0]}
            drivewayImages={driveway.images}
            stadium={driveway.stadium}
            publicDisplay={driveway.publicDisplay}
            postedAt={driveway.PostedAt}
            drivewayName={driveway.name}
            rules={driveway.rules}
            drivewayAddress={driveway.address}
            walkMin={driveway.walk}
            price={driveway.price}
            largestFittingVehicle={driveway.largestFittingVehicle}
            view={viewMode}
            games={driveway.games}
            selectedGameDate={selectedGameDate}
            isModalOpen={openDrivewayId === driveway._id}
            onOpenModal={() => setOpenDrivewayId(driveway._id)}
            onCloseModal={() => setOpenDrivewayId(null)}
        />
    ));


    return(
        <div className="w-full">
        <div className="px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5">
        <div className="flex gap-2">
            <CiLocationOn />
            <p className="text-brand-500 text-sm">WRIGLEYVILLE, CHICAGO</p>
        </div>
        <p className="text-3xl font-semibold">Game day starts with a good spot.</p>
        <p className="text-text-muted text-sm">Park in a neighbor's driveway. Walk to Wrigley. Enjoy the game.</p>
        <FilteringNAV
            selectedGameDate={selectedGameDate}
            onSelectGameDate={setSelectedGameDate}
            games={games}
            isLoading={isLoadingGames}
            selectedVehicle={selectedVehicle}
            onSelectVehicle={setSelectedVehicle}
        />
        <div className="flex gap-2">
            <div className="relative inline-flex">
                <Button
                    type="button"
                    title="Filters"
                    aria-expanded={isFiltersModalOpen}
                    aria-controls="driveway-filters"
                    onClick={() => setIsFiltersModalOpen((open) => !open)}
                    className="bg-surface-subtle text-brand-300 text-sm border-1 border-border-subtle hover:bg-brand-50"
                >
                    <span className="inline-flex items-center gap-2">
                        <GoFilter aria-hidden="true" />
                        Filters
                    </span>
                </Button>
                <DrivewayFiltersPopover
                    open={isFiltersModalOpen}
                    filters={filters}
                    onApply={setFilters}
                    onClose={() => setIsFiltersModalOpen(false)}
                />
            </div>
            <Button
                type="button"
                aria-pressed={filters.minPrice === null && filters.maxPrice === 30}
                onClick={() => setFilters((current) => ({
                    ...current,
                    minPrice: null,
                    maxPrice: current.minPrice === null && current.maxPrice === 30 ? null : 30,
                }))}
                className="bg-surface-subtle text-brand-300 border-1 text-sm border-border-subtle hover:bg-brand-50 aria-pressed:bg-brand-50"
            >
                Under 30$
            </Button>
            <Button
                type="button"
                aria-pressed={filters.maxWalk === 5}
                onClick={() => setFilters((current) => ({ ...current, maxWalk: current.maxWalk === 5 ? null : 5 }))}
                className="bg-surface-subtle text-brand-300 border-1 text-sm border-border-subtle hover:bg-brand-50 aria-pressed:bg-brand-50"
            >
                5 min walk
            </Button>
        </div>
        </div>


        <CardHeader className="text-xl font-semibold mt-3 pl-0 pb-0">Spots near Wrigley Field</CardHeader>
        </div>

        <div className="mt-2 flex flex-col lg:flex-row lg:items-stretch">
        <div className="w-full px-4 pb-8 sm:px-6 lg:w-1/2 lg:pl-8 lg:pr-6">
            <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-text-muted">
                    {filteredDriveways.length} {filteredDriveways.length === 1 ? "spot" : "spots"}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-2 text-sm text-text-muted">
                        <span>Sort:</span>
                        <select
                            value={sortOrder}
                            onChange={(event) => {
                                const value = event.currentTarget.value;
                                if (value === "recommended" || value === "price-low" || value === "price-high") {
                                    setSortOrder(value);
                                }
                            }}
                            className="rounded border border-border-subtle bg-surface-base px-2 py-1 text-text-main"
                        >
                            <option value="recommended">Recommended</option>
                            <option value="price-low">Price: low to high</option>
                            <option value="price-high">Price: high to low</option>
                        </select>
                    </label>
                    <div className="flex items-center gap-1">
                        <Button
                            type="button"
                            title="List view"
                            aria-label="List view"
                            aria-pressed={viewMode === "list"}
                            onClick={() => setViewMode("list")}
                            className="rounded border border-border-subtle bg-surface-base p-2 text-text-muted hover:bg-brand-50 aria-pressed:bg-brand-50 aria-pressed:text-brand-600"
                        >
                            <LuList aria-hidden="true" />
                        </Button>
                        <Button
                            type="button"
                            title="Grid view"
                            aria-label="Grid view"
                            aria-pressed={viewMode === "grid"}
                            onClick={() => setViewMode("grid")}
                            className="rounded border border-border-subtle bg-surface-base p-2 text-text-muted hover:bg-brand-50 aria-pressed:bg-brand-50 aria-pressed:text-brand-600"
                        >
                            <LuLayoutGrid aria-hidden="true" />
                        </Button>
                    </div>
                </div>
            </div>
            <VerticalCardList
                spacing={viewMode === "grid" ? "space-y-0" : "space-y-4"}
                className={viewMode === "grid" ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2" : ""}
            >
                {drivewayCards.length > 0 ? drivewayCards : (
                    <p className="py-8 text-center text-sm text-text-muted">No spots match these filters.</p>
                )}
            </VerticalCardList>
        </div>
        <DrivewayMap driveways={filteredDriveways} onSelectDriveway={setOpenDrivewayId} className="h-96 w-full lg:h-auto lg:min-h-[640px] lg:flex-1" />
        </div>
        </div>
    )
}