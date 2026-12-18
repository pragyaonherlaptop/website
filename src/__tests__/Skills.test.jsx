import React from 'react';
import { render, screen } from '@testing-library/react';
import Skills from '../components/Skills';

describe('Skills', () => {
  test('renders each skill as a list item', () => {
    const skills = ['React', 'TypeScript', 'Testing'];
    render(<Skills skills={skills} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(skills.length);
    skills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });
});
