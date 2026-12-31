import { render, screen, fireEvent } from '@testing-library/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ContactForm from './components/ContactForm';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.className = '';
});

test('Header renders brand, navigation links, and toggles mobile menu state', () => {
  const { container } = render(<Header />);
  expect(screen.getByText(/Mayatopia/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /About Us/i })).toHaveAttribute('href', '/about');
  expect(screen.getByRole('link', { name: /Products/i })).toHaveAttribute('href', '/products');
  expect(screen.getByRole('link', { name: /Blogs/i })).toHaveAttribute('href', '/blogs');
  expect(screen.getByRole('link', { name: /Contact Us/i })).toHaveAttribute('href', '/contact');

  const hamburger = container.querySelector('.hamburger-menu');
  expect(hamburger).not.toBeNull();
  fireEvent.click(hamburger);
  expect(document.body.classList.contains('menu-open')).toBe(true);
  fireEvent.click(screen.getByRole('link', { name: /About Us/i }));
  expect(document.body.classList.contains('menu-open')).toBe(false);
});

test('HeroSection displays headline, value copy, CTA button, and VR image', () => {
  render(<HeroSection />);
  expect(screen.getByRole('heading', { name: /Welcome to Virtual Envi/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Learn More/i })).toBeInTheDocument();
  expect(screen.getByAltText(/Virtual Reality/i)).toBeInTheDocument();
});

test('Footer displays navigation links, Dehradun location, and Mayatopia copyright', () => {
  render(<Footer />);
  expect(screen.getByText(/Dehradun, Uttarakhand, India/i)).toBeInTheDocument();
  expect(screen.getByText(/Mayatopia Pvt Ltd/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Privacy Policy/i })).toHaveAttribute('href', '/privacy');
});

test('ContactForm renders required email input, textarea, send button, and map iframe', () => {
  render(<ContactForm />);
  expect(screen.getByRole('heading', { name: /^Contact$/i })).toBeInTheDocument();
  const emailInput = screen.getByPlaceholderText(/Email \*/i);
  expect(emailInput).toBeRequired();
  expect(screen.getByPlaceholderText(/Message/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Send/i })).toBeInTheDocument();
  expect(screen.getByTitle(/UPES Dehradun Location/i)).toBeInTheDocument();
});

test('App renders theme toggle and persists light/dark mode in localStorage', () => {
  sessionStorage.setItem('hasVisited', 'true');
  render(<App />);
  const toggleBtn = screen.getByRole('button', { name: /Dark Mode/i });
  expect(document.body.className).toBe('light');
  fireEvent.click(toggleBtn);
  expect(document.body.className).toBe('dark');
  expect(localStorage.getItem('theme')).toBe('dark');
  expect(screen.getByRole('button', { name: /Light Mode/i })).toBeInTheDocument();
});
