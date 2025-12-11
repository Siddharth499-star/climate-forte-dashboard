import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PaginationButtons({currentPage, totalPages, onPageChange}: PaginationProps) {

  const pages = Array.from({length: totalPages}, (_, i) => i+1);
  
  const handlePrevious = () => {
      if (currentPage > 1) {
      onPageChange(currentPage - 1);
      }
  };

  const handleNext = () => {
      if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
      }
  };
  return (
    <div className="flex flex-col items-center md:flex-row justify-between my-4">
        <p>Showing {currentPage} of {totalPages} pages</p>
        <Pagination className="bg-white rounded-lg my-3 w-max py-1">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onClick={handlePrevious} className="cursor-pointer" />
          </PaginationItem>
          {pages.map((page) => (
            <PaginationItem key={page} >
              <PaginationLink
                isActive={page === currentPage}
               
                className="text-black cursor-pointer active:text-blue-600  font-semibold" 
                >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext onClick={handleNext} className="cursor-pointer"/>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
