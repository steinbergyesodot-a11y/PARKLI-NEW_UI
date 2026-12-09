import { useId, useState } from "react";
import { FaCarSide, FaPersonWalking, FaTruckPickup, FaVanShuttle } from "react-icons/fa6";
import { Card, CardDescription, CardHeader, CardTitle } from "../../../components/primitives/Card";
import { Modal } from "../../../components/primitives/Modal";
import { FaStar } from "react-icons/fa";
import Button from "../../../components/primitives/Button";
import { CiCalendar } from "react-icons/ci";
import { IoArrowForward, IoChevronBack, IoChevronForward, IoInformationCircleOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
import { Select } from "../../../components/primitives/Select";
import { useNavigate } from "react-router";

const monthOptions = [
    { value: "", label: "All months" },
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
];
export interface IGame {
    _id: string;
  visiting_team: string;
  game_time: string,
  parkingBegins: string;
  date: string;
  booked: boolean;
  blocked: boolean;
}

// function formatSelectedGameDate(gameDate: string) {
//     return new Date(`${gameDate}T00:00:00`).toLocaleDateString("en-US", {
//         month: "short",
//         day: "numeric",
//         year: "numeric",
//     });
// }

export type LargestFittingVehicle = "Compact / sedan" | "Mid-size SUV" | "Full-size SUV" | "Pickup truck / large van" | "";

const VEHICLE_ICONS = {
    "Compact / sedan": FaCarSide,
    "Mid-size SUV": FaCarSide,
    "Full-size SUV": FaVanShuttle,
    "Pickup truck / large van": FaTruckPickup,
};

const VEHICLE_EXAMPLES: Record<Exclude<LargestFittingVehicle, "">, string> = {
    "Compact / sedan": "Toyota Corolla · Honda Civic · Hyundai Elantra",
    "Mid-size SUV": "Toyota RAV4 · Honda CR-V · Ford Escape",
    "Full-size SUV": "Chevrolet Tahoe · Ford Expedition · GMC Yukon",
    "Pickup truck / large van": "Ford F-150 · Chevrolet Silverado · Ram 1500",
};

interface DrivewayCardProps {
    drivewayId: string
    drivewayImage: string
    drivewayName: string
    drivewayAddress: string
    walkMin: number
    price: number
    drivewayImages?: string[]
    stadium?: string
    rules: string []
    publicDisplay?: string
    postedAt?: string
    view?: "list" | "grid"
    games: IGame[]
    largestFittingVehicle?: LargestFittingVehicle
    selectedGameDate: string | null
    isModalOpen: boolean
    onOpenModal: () => void
    onCloseModal: () => void
}  

export function DrivewayCard({ drivewayId, drivewayImage, drivewayImages = [], drivewayName, drivewayAddress, walkMin, price, stadium,rules, postedAt, view = "list", games = [], largestFittingVehicle, selectedGameDate, isModalOpen, onOpenModal, onCloseModal }: DrivewayCardProps) {
    const [modalTab, setModalTab] = useState<"details" | "games">("details");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [expandedImageIndex, setExpandedImageIndex] = useState<number | null>(null);
    const cancellationTooltipId = useId();
    const navigate = useNavigate();
    const galleryImages = drivewayImages.length > 0 ? drivewayImages : [drivewayImage];
    const LargestVehicleIcon = largestFittingVehicle ? VEHICLE_ICONS[largestFittingVehicle] : null;
 
    const selectedGame = selectedGameDate === null
        ? undefined
        : games.find((game) => game.date.slice(0, 10) === selectedGameDate);
    const availability = selectedGameDate === null
        ? null
        : selectedGame && !selectedGame.booked && !selectedGame.blocked
            ? "Available"
            : "unavailable on selected date";

    const filteredGames = games.filter((game) => (
        selectedMonth === "" || String(Number(game.date.split("-")[1])) === selectedMonth
    ));

    return(
        <>
        <Card className={`h-auto w-full cursor-pointer border border-brand-100 ${availability === "unavailable on selected date" ? "opacity-75" : ""}`} onClick={onOpenModal}>
             <div className={`flex gap-3 p-3 ${view === "grid" ? "flex-col" : "flex-col sm:flex-row"}`}>
                <img
                src={drivewayImage}
                alt="Parking spot"
                className={`w-full rounded-lg object-cover ${view === "grid" ? "h-40" : "h-44 sm:h-auto sm:w-36 sm:self-stretch"}`}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                         <h3 className="truncate text-md font-semibold">{drivewayName}</h3>
                   <p className="flex min-w-0 items-center gap-1 text-sm text-text-muted">
                    <FaStar className="shrink-0 text-text-muted" />
                    <span className="truncate">4.98 {drivewayAddress}</span>
                   </p>
                   <p className="flex items-center gap-1 text-sm text-text-muted"><FaPersonWalking className="shrink-0 text-text-muted" />
                    {walkMin} min walk to the ballpark</p>
                   {availability === "Available" || availability === "unavailable on selected date" ? (
                    <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${availability === "Available" ? "bg-brand-50 text-primary" : "bg-danger-subtle text-danger"}`}>
                        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />
                        {availability}
                    </span>
                   ) : (
                    <p className="max-w-full break-words text-sm leading-tight font-medium text-text-muted">{availability}</p>
                   )}
                   <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex flex-wrap gap-2">
                        <Button className="flex items-center gap-2 text-sm"><CiCalendar/> All game dates</Button>
                        <Button className="bg-surface-subtle text-brand-300 border text-sm border-border-subtle hover:bg-brand-50">View spot</Button>
                    </div>
                    <div className="flex min-w-0 items-center gap-2">
                    <div className="min-w-0 text-right">
                        <p className="font-semibold text-text-main">${price} <span className="text-sm font-normal text-text-muted">/ game</span></p>
                    </div>
                    </div>
                   </div>
                </div>
             </div>
        </Card>

        {/* Sibling of Card so clicks inside the modal don't bubble to the card's onClick */}
        <Modal open={isModalOpen} onClose={onCloseModal} title={drivewayName} className={modalTab === "games" ? "max-w-xl" : "max-w-md"}>
            <p className="text-sm text-text-muted">{drivewayAddress}</p>
                            <div className="grid w-full max-w-full grid-cols-2 items-center gap-1 rounded-button bg-gray-100 p-1" role="group" aria-label="Parking information">
                                <Button type="button" className="inline-flex h-full min-w-0 items-center justify-center gap-2 border border-transparent bg-transparent text-sm font-semibold text-text-muted shadow-none hover:bg-[#eceef1] hover:text-text-main aria-pressed:-translate-y-px aria-pressed:bg-surface-base aria-pressed:text-text-main aria-pressed:shadow-[0_2px_5px_rgb(0_0_0/0.1)] aria-pressed:hover:bg-surface-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-pressed={modalTab === "details"} onClick={() => setModalTab("details")}><CiCalendar/> Details</Button>
                                <Button type="button" className="inline-flex h-full min-w-0 items-center justify-center gap-2 border border-transparent bg-transparent text-sm font-semibold text-text-muted shadow-none hover:bg-[#eceef1] hover:text-text-main aria-pressed:-translate-y-px aria-pressed:bg-surface-base aria-pressed:text-text-main aria-pressed:shadow-[0_2px_5px_rgb(0_0_0/0.1)] aria-pressed:hover:bg-surface-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-pressed={modalTab === "games"} onClick={() => setModalTab("games")}><CiCalendar/> All game dates</Button>
                            </div>
            {modalTab === "details" && (
                <>
            <div className="grid grid-cols-2 gap-2">
                {galleryImages.map((src, index) => (
                    <button
                        key={`${src}-${index}`}
                        type="button"
                        aria-label={`Expand image ${index + 1} of ${drivewayName}`}
                        onClick={() => setExpandedImageIndex(index)}
                        className="cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        <img src={src} alt={drivewayName} className="h-32 w-full rounded-lg object-cover" />
                    </button>
                ))}
            </div>

            
            <div className="flex flex-col gap-1 text-sm text-text-muted">
                {stadium && <p>{walkMin} min walk to {stadium}</p>}
                {postedAt && <p>Posted {new Date(postedAt).toLocaleDateString()}</p>}
                {largestFittingVehicle && LargestVehicleIcon && (
                    <p className="flex items-start gap-2">
                        <LargestVehicleIcon aria-hidden="true" className="shrink-0 text-lg text-primary" />
                        <span>
                            <span className="block text-text-main">Largest vehicle that fits: {largestFittingVehicle}</span>
                            <span className="block text-xs">Examples: {VEHICLE_EXAMPLES[largestFittingVehicle]}</span>
                        </span>
                    </p>
                )}
            </div>
            <Card className="h-auto min-w-0 p-4">
                <CardHeader className="p-0 pb-2 font-semibold">Notes from owner</CardHeader>
                <ul className="divide-y divide-border-subtle">
                    {rules.map((rule, index) => (
                        <li key={index} className="flex items-start gap-3 py-2 first:pt-0 last:pb-0">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                            <CardDescription className="whitespace-pre-wrap wrap-anywhere text-text-main">{rule}</CardDescription>
                        </li>
                    ))}
                </ul>
            </Card>
            <div className="relative flex items-center gap-2 text-sm">
                <IoShieldCheckmarkOutline aria-hidden="true" className="shrink-0 text-lg text-green-600" />
                <p>Free cancellation</p>
                <span className="group/info inline-flex shrink-0">
                    <button
                        type="button"
                        aria-label="Cancellation policy"
                        aria-describedby={cancellationTooltipId}
                        className="inline-flex size-8 items-center justify-center rounded text-text-muted hover:bg-surface-subtle hover:text-text-main focus-visible:outline-2 focus-visible:outline-primary"
                    >
                        <IoInformationCircleOutline aria-hidden="true" className="text-lg" />
                    </button>
                    <span
                        id={cancellationTooltipId}
                        role="tooltip"
                        className="pointer-events-none invisible absolute bottom-full right-0 z-10 mb-2 w-64 max-w-full rounded-md bg-text-main p-3 text-xs leading-relaxed text-white shadow-pop group-hover/info:visible group-focus-within/info:visible"
                    >l
                        Cancel at least 24 hours before your parking start time to receive a full refund.
                    </span>
                </span>
            </div>
                    <p className="font-semibold">${price} <span className="text-sm font-normal text-text-muted">/ game</span></p>
                    <Button className="flex items-center justify-center gap-2" onClick={() => setModalTab("games")}>Select date<IoArrowForward aria-hidden="true" className="shrink-0" /></Button>
            </>
            )}

            {modalTab === "games" && (
            <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
                <p className="text-sm text-text-muted">2027</p>
                <Select
                    aria-label="Month"
                    options={monthOptions}
                    value={selectedMonth}
                    onChange={(event) => setSelectedMonth(event.target.value)}
                />
            </div>
            {filteredGames.length === 0 ? (
                <p role="status" className="text-sm text-text-muted">No home games available for the selected month.</p>
            ) : (
                <ul aria-label="Cubs home games" className="flex flex-col gap-3">
                    {filteredGames.map((game) => (
                        <li key={game._id}>
                            <Card className="flex h-auto min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
                                <div className="flex min-w-0 flex-1 flex-col gap-2">
                                <CardTitle className="text-base font-semibold leading-normal tracking-normal">
                                    Cubs vs {game.visiting_team}
                                </CardTitle>
                                <div className="flex flex-wrap items-center gap-2">
                                <CardDescription>
                                    {new Date(game.date).toLocaleDateString("en-US", {
                                        timeZone: "UTC",
                                        weekday: "short",
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </CardDescription>
                                <span aria-hidden="true" className="text-sm text-text-muted">&middot;</span>
                                <CardDescription>
                                    {game.game_time} CT
                                </CardDescription>
                                </div>
                                <CardDescription>Parking begins {game.parkingBegins} CT</CardDescription>
                                <p className={`inline-flex items-center gap-1.5 self-start text-sm rounded px-3 py-1 ${game.booked || game.blocked ? "text-danger bg-danger-subtle" : "text-primary bg-border-subtle"}`}>
                                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
                                    {game.blocked ? "Booked" : game.booked ? "Booked" : "Available"}
                                </p>
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-2">
                                    <p className="font-semibold text-text-main">
                                        ${price} <span className="text-sm font-normal text-text-muted">/ game</span>
                                    </p>
                                    <Button
                                        type="button"
                                        disabled={game.booked || game.blocked}
                                        className="flex items-center justify-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                                        onClick={() => navigate(`/payment/${drivewayId}?gameId=${encodeURIComponent(game._id)}`)}
                                    >
                                        Continue to payment
                                        <IoArrowForward aria-hidden="true" className="shrink-0" />
                                    </Button>
                                </div>
                            </Card>
                        </li>
                    ))} 
                    
                </ul>
            )}
            </div>
            )}
            
        </Modal>
        <Modal
            open={expandedImageIndex !== null}
            onClose={() => setExpandedImageIndex(null)}
            className="max-w-5xl"
        >
            {expandedImageIndex !== null && (
                <div className="flex items-center justify-center gap-3">
                    {galleryImages.length > 1 && (
                        <button
                            type="button"
                            aria-label="Previous image"
                            onClick={() => setExpandedImageIndex((expandedImageIndex - 1 + galleryImages.length) % galleryImages.length)}
                            className="shrink-0 rounded-full p-2 text-2xl text-text-main hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            <IoChevronBack aria-hidden="true" />
                        </button>
                    )}
                    <img
                        src={galleryImages[expandedImageIndex]}
                        alt={drivewayName}
                        className="max-h-[70vh] min-w-0 flex-1 rounded-lg object-contain"
                    />
                    {galleryImages.length > 1 && (
                        <button
                            type="button"
                            aria-label="Next image"
                            onClick={() => setExpandedImageIndex((expandedImageIndex + 1) % galleryImages.length)}
                            className="shrink-0 rounded-full p-2 text-2xl text-text-main hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            <IoChevronForward aria-hidden="true" />
                        </button>
                    )}
                </div>
            )}
        </Modal>
        </>
    )
}
