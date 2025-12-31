import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function PostsPagination({
  page,
  totalPage,
  loadPage,
}: {
  page: number;
  totalPage: number;
  loadPage: (page: number) => void;
}) {
  return (
    <Stack spacing={2} alignItems="center" sx={{ my: 4 }}>
      <Pagination
        count={totalPage}
        page={page}
        color="primary"
        shape="rounded"
        size="large"
        siblingCount={4}
        boundaryCount={1}
        onChange={(_, newPage) => loadPage(newPage)}
      />
    </Stack>
  );
}
