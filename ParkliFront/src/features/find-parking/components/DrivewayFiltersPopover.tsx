import { useEffect, useRef, useState, type FormEvent } from "react";
import Button from "../../../components/primitives/Button";

export interface DrivewayFilters {
    minPrice: number | null;
    maxPrice: number | null;
    maxWalk: number | null;
}

interface DrivewayFiltersPopoverProps {
    open: boolean;
    filters: DrivewayFilters;
    onApply: (filters: DrivewayFilters) => void;
    onClose: () => void;
}

export function DrivewayFiltersPopover({ open, filters, onApply, onClose }: DrivewayFiltersPopoverProps) {
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [maxWalk, setMaxWalk] = useState("");
    const [validationMessage, setValidationMessage] = useState("");
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        setMinPrice(filters.minPrice?.toString() ?? "");
        setMaxPrice(filters.maxPrice?.toString() ?? "");
        setMaxWalk(filters.maxWalk?.toString() ?? "");
        setValidationMessage("");
    }, [open, filters]);

    useEffect(() => {
        if (!open) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") onClose();
        }

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const parsedMinPrice = minPrice === "" ? null : Number(minPrice);
        const parsedMaxPrice = maxPrice === "" ? null : Number(maxPrice);

        if (parsedMinPrice !== null && parsedMaxPrice !== null && parsedMinPrice > parsedMaxPrice) {
            setValidationMessage("Minimum price must be less than or equal to maximum price.");
            return;
        }

        onApply({
            minPrice: parsedMinPrice,
            maxPrice: parsedMaxPrice,
            maxWalk: maxWalk === "" ? null : Number(maxWalk),
        });
        onClose();
    }

    return (
        open ? (
            <div
                ref={popoverRef}
                id="driveway-filters"
                role="dialog"
                aria-labelledby="driveway-filters-title"
                className="absolute left-0 top-full z-30 mt-2 w-[min(24rem,calc(100vw-2rem))] rounded-lg border border-border-subtle bg-surface-base p-5 shadow-pop"
            >
                <div className="mb-4 flex items-start justify-between gap-3">
                    <h2 id="driveway-filters-title" className="text-lg font-semibold">Filter parking spots</h2>
                    <button
                        type="button"
                        aria-label="Close filters"
                        onClick={onClose}
                        className="text-2xl leading-none text-text-muted"
                    >
                        &times;
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                <fieldset className="space-y-3">
                    <legend className="font-semibold text-text-main">Price per game</legend>
                    <div className="grid grid-cols-2 gap-3">
                        <label className="space-y-1 text-sm text-text-muted">
                            <span>Minimum price ($)</span>
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={minPrice}
                                onChange={(event) => setMinPrice(event.target.value)}
                                className="w-full rounded border border-border-subtle bg-surface-base px-3 py-2 text-text-main"
                            />
                        </label>
                        <label className="space-y-1 text-sm text-text-muted">
                            <span>Maximum price ($)</span>
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={maxPrice}
                                onChange={(event) => setMaxPrice(event.target.value)}
                                className="w-full rounded border border-border-subtle bg-surface-base px-3 py-2 text-text-main"
                            />
                        </label>
                    </div>
                </fieldset>
                <label className="block space-y-1 text-sm text-text-muted">
                    <span>Maximum walking time (minutes)</span>
                    <input
                        type="number"
                        min="0"
                        step="1"
                        value={maxWalk}
                        onChange={(event) => setMaxWalk(event.target.value)}
                        className="w-full rounded border border-border-subtle bg-surface-base px-3 py-2 text-text-main"
                    />
                </label>
                {validationMessage && <p role="alert" className="text-sm text-red-700">{validationMessage}</p>}
                <div className="flex justify-end gap-2">
                    <Button type="button" onClick={() => {
                        onApply({ minPrice: null, maxPrice: null, maxWalk: null });
                        onClose();
                    }} className="border border-border-subtle bg-surface-base text-text-main hover:bg-surface-subtle">
                        Clear filters
                    </Button>
                    <Button type="submit">Apply filters</Button>
                </div>
                </form>
            </div>
        ) : null
    );
}
