import Navbar from './Navbar';

export default function Layout({ currentPage, setCurrentPage }) {
  return (
    <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
  );
}