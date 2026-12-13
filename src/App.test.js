import { render, screen } from '@testing-library/react';
import routes from './seoRoutes.json';

// CRA's Jest resolver predates React Router 7's package exports.
jest.mock('react-router-dom', () => ({
  Link: ({to, children}) => <a href={to}>{children}</a>,
}), {virtual: true});
const { default: FounderStudy, FounderCard } = require('./FounderStudy');

test.each(['tikiti', 'tumren'])('%s has a project card, case study and live product link', id => {
  window.scrollTo = jest.fn();
  const path = '/' + id + '-case-study';
  render(<><FounderCard id={id}/><FounderStudy id={id}/></>);
  expect(screen.getByRole('link', {name: /read case study/i})).toHaveAttribute('href', path);
  expect(routes.some(route => route.path === path)).toBe(true);
  expect(screen.getByRole('link', {name: /Explore Tikiti|Visit the pilot/})).toHaveAttribute('href', id === 'tikiti' ? 'https://www.gettikiti.com' : 'https://tumren.com');
  expect(screen.getByRole('heading', {level: 1})).toBeVisible();
});
