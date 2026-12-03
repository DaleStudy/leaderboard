import { useState } from "react";

type UsePagination = <Data>(params: {
  totalItems: Data[];
  pageSize?: number;
}) => {
  currentPage: number;
  totalPages: number;
  items: Data[];
  goNext: () => void;
  goPrevious: () => void;
};

const firstPage = (items: unknown[]) => (items.length === 0 ? 0 : 1);

const usePagination: UsePagination = ({ totalItems, pageSize = 16 }) => {
  const [currentPage, setCurrentPage] = useState(() => firstPage(totalItems));
  const [prevTotalItems, setPrevTotalItems] = useState(totalItems);

  if (totalItems !== prevTotalItems) {
    setPrevTotalItems(totalItems);
    setCurrentPage(firstPage(totalItems));
  }

  const totalPages = Math.ceil(totalItems.length / pageSize);

  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const items = totalItems.slice(start, end);

  const goNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goPrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return {
    currentPage,
    totalPages,
    items,
    goNext,
    goPrevious,
  };
};

export default usePagination;
