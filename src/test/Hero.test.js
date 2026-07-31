import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Hero from '../landing_page/home/Hero';

const mockedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedNavigate,
}));

describe('Hero Component', () => {
  beforeEach(() => {
    mockedNavigate.mockReset();
  });

  test('renders hero image', () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );

    const heroImage = screen.getByAltText('Hero Image');

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute('src', 'media/images/homeHero.png');
  });

  test('navigates to signup page when signup button is clicked', () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );

    const signupButton = screen.getByRole('button', { name: /signup now/i });

    expect(signupButton).toBeInTheDocument();

    fireEvent.click(signupButton);

    expect(mockedNavigate).toHaveBeenCalledWith('/signup');
  });
});