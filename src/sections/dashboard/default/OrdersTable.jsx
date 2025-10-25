import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import { forwardRef } from 'react';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import RateReviewIcon from '@mui/icons-material/RateReview';
import TagIcon from '@mui/icons-material/Tag';
import EventIcon from '@mui/icons-material/Event';
import StarIcon from '@mui/icons-material/Star';

function generateEvaluations() {
  const base = [
    { id: 'sess1', timestamp: '2025-09-01', question: 'Triệu chứng COVID?', answer: 'Ho, sốt...', rating: 1, feedback: 'Sai thông tin' },
    { id: 'sess2', timestamp: '2025-09-02', question: 'Lịch khám tim?', answer: 'Thứ 2...', rating: 5, feedback: 'Tốt' },
    { id: 'sess3', timestamp: '2025-09-03', question: 'Thuốc kháng sinh?', answer: 'Không tự ý...', rating: 1, feedback: 'Không chi tiết' }
  ];
  const more = Array.from({ length: 17 }, (_, i) => ({
    id: `sess${i + 4}`,
    timestamp: `2025-09-${String((i % 7) + 1).padStart(2, '0')}`,
    question: `Câu hỏi ${i + 4}`,
    answer: `Trả lời ${i + 4}`,
    rating: Math.floor(Math.random() * 5) + 1,
    feedback: `Phản hồi ${i + 4}`
  }));
  return [...base, ...more];
}

function toDateOnly(value) {
  const date = new Date(value);
  // Normalize to 00:00 for inclusive comparisons
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export default function OrderTable() {
  const [evaluations] = useState(generateEvaluations);
  const [startDate, setStartDate] = useState('2025-09-01');
  const [endDate, setEndDate] = useState('2025-09-07');
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState(''); // '1'..'5' or '' for all
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const start = toDateOnly(startDate);
    const end = toDateOnly(endDate);
    const text = search.trim().toLowerCase();
    const ratingNum = ratingFilter ? Number(ratingFilter) : null;
    return evaluations.filter((e) => {
      const d = toDateOnly(e.timestamp);
      if (d < start || d > end) return false;
      if (ratingNum && e.rating !== ratingNum) return false;
      if (!text) return true;
      return (
        e.id.toLowerCase().includes(text) ||
        e.timestamp.toLowerCase().includes(text) ||
        e.question.toLowerCase().includes(text) ||
        e.answer.toLowerCase().includes(text) ||
        String(e.rating).includes(text) ||
        e.feedback.toLowerCase().includes(text)
      );
    });
  }, [evaluations, startDate, endDate, search, ratingFilter]);

  function handleExportExcel() {
    const tableHtml = `
      <table border="1" cellspacing="0" cellpadding="6">
        <thead>
          <tr>
            <th>Session ID</th>
            <th>Timestamp</th>
            <th>Question</th>
            <th>Answer</th>
            <th>Rating</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          ${filtered
            .map(
              (e) => `<tr>
                <td>${e.id}</td>
                <td>${e.timestamp}</td>
                <td>${e.question}</td>
                <td>${e.answer}</td>
                <td>${e.rating}</td>
                <td>${e.feedback}</td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table>`;
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8" /></head><body>${tableHtml}</body></html>`;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'evaluations.xls';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handlePrint() {
    const win = window.open('', '_blank');
    if (!win) return;
    const tableHtml = `
      <html>
        <head><title>Đánh giá chi tiết</title></head>
        <body>
          <h3>Đánh giá chi tiết</h3>
          <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;width:100%">
            <thead>
              <tr>
                <th>ID Phiên</th>
                <th>Thời gian</th>
                <th>Câu hỏi</th>
                <th>Trả lời</th>
                <th>Đánh giá</th>
                <th>Phản hồi</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (e) => `<tr>
                    <td>${e.id}</td>
                    <td>${e.timestamp}</td>
                    <td>${e.question}</td>
                    <td>${e.answer}</td>
                    <td>${e.rating}</td>
                    <td>${e.feedback}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
          <script>window.onload = function(){ window.print(); }</script>
        </body>
      </html>`;
    win.document.write(tableHtml);
    win.document.close();
  }

  function handleChangePage(_, newPage) {
    setPage(newPage);
  }

  function handleChangeRowsPerPage(event) {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }

  const paginated = useMemo(() => {
    const start = page * rowsPerPage;
    return filtered.slice(start, start + rowsPerPage);
  }, [filtered, page, rowsPerPage]);

  const Transition = useMemo(
    () =>
      forwardRef(function Transition(props, ref) {
        return <Slide direction="up" ref={ref} {...props} />;
      }),
    []
  );

  function handleRowClick(row) {
    setSelected(row);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  return (
    <Box sx={{ pt: 3 }}>
      <Stack direction="col" spacing={2} sx={{ pl: 3, mb: 2, flexWrap: 'wrap', '& > *': { mt: 3 } }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <Typography variant="body2">Lọc thời gian:</Typography>
          <TextField
            type="date"
            size="small"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            inputProps={{ 'aria-label': 'start-date' }}
          />
          <Typography variant="body2">đến</Typography>
          <TextField
            type="date"
            size="small"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            inputProps={{ 'aria-label': 'end-date' }}
          />
          <Button variant="contained" size="small" onClick={() => setPage(0)}>
            Lọc
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 3 }}>
          <TextField
            placeholder="Search toàn bảng"
            size="small"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            sx={{ minWidth: 240 }}
          />
          <TextField
            select
            size="small"
            // label="Rating"
            SelectProps={{ native: true }}
            value={ratingFilter}
            onChange={(e) => {
              setRatingFilter(e.target.value);
              setPage(0);
            }}
            sx={{ width: 140 }}
          >
            <option value="">Tất cả</option>
            <option value="1">1 sao</option>
            <option value="2">2 sao</option>
            <option value="3">3 sao</option>
            <option value="4">4 sao</option>
            <option value="5">5 sao</option>
          </TextField>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={handleExportExcel}>
            Export Excel
          </Button>
          <Button variant="outlined" onClick={handlePrint}>
            Print
          </Button>
        </Stack>
      </Stack>

      <TableContainer
        sx={{
          width: '100%',
          overflowX: 'auto',
          position: 'relative',
          display: 'block',
          maxWidth: '100%',
          '& td, & th': { whiteSpace: 'nowrap' }
        }}
      >
        <Table aria-label="evaluations-table">
          <TableHead>
            <TableRow>
              <TableCell>Session ID</TableCell>
              <TableCell>Timestamp</TableCell>
              <TableCell>Question</TableCell>
              <TableCell>Answer</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Feedback</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.map((row) => (
              <TableRow key={row.id} hover onClick={() => handleRowClick(row)} sx={{ cursor: 'pointer' }}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.timestamp}</TableCell>
                <TableCell>{row.question}</TableCell>
                <TableCell>{row.answer}</TableCell>
                <TableCell>{row.rating}</TableCell>
                <TableCell>{row.feedback}</TableCell>
              </TableRow>
            ))}
            {paginated.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  Không có dữ liệu
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        TransitionComponent={Transition}
        aria-labelledby="evaluation-dialog-title"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: '0 12px 40px rgba(0,0,0,0.2)'
          }
        }}
      >
        <DialogTitle
          id="evaluation-dialog-title"
          sx={{
            pr: 6,
            py: 2,
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            color: '#fff'
          }}
        >
          Chi tiết đánh giá
          <IconButton aria-label="close" onClick={handleClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent
          dividers
          sx={{
            backgroundColor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#fafafa'),
            maxHeight: '60vh',
            overflowY: 'auto'
          }}
        >
          {selected && (
            <Stack spacing={2}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Chip icon={<TagIcon />} color="primary" label={`Session: ${selected.id}`} />
                <Chip icon={<EventIcon />} color="secondary" label={`Ngày: ${selected.timestamp}`} />
                <Chip
                  icon={<StarIcon />}
                  color={selected.rating >= 4 ? 'success' : selected.rating <= 2 ? 'error' : 'warning'}
                  label={`Rating: ${selected.rating}/5`}
                />
              </Stack>
              <Divider />
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <HelpOutlineIcon color="primary" />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Câu hỏi
                  </Typography>
                </Stack>
                <Typography variant="body1">{selected.question}</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <ChatBubbleOutlineIcon color="secondary" />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Trả lời
                  </Typography>
                </Stack>
                <Typography variant="body1">{selected.answer}</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <RateReviewIcon color="success" />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Phản hồi
                  </Typography>
                </Stack>
                <Typography variant="body1">{selected.feedback}</Typography>
              </Stack>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ backgroundColor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : '#fafafa') }}>
          <Button variant="contained" onClick={handleClose}>
            Đóng
          </Button>
        </DialogActions>
      </Dialog>
      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Rows"
      />
    </Box>
  );
}
