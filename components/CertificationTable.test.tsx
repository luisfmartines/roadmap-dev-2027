import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { certifications, site } from '@/lib/content';
import { CertificationTable } from './CertificationTable';

describe('CertificationTable', () => {
  it('marca só as linhas "Cortar", mantendo a nota visível', () => {
    render(
      <>
        <h2 id="certs">Certificações</h2>
        <CertificationTable
          certifications={certifications}
          labels={site.cursos.certificacoes}
          labelledBy="certs"
        />
      </>,
    );

    expect(
      screen.getByRole('table', { name: 'Certificações' }),
    ).toBeInTheDocument();
    const rows = screen.getAllByTestId('certification');
    expect(rows).toHaveLength(certifications.length);

    certifications.forEach((cert, index) => {
      const row = rows[index]!;
      expect(row.hasAttribute('data-cut')).toBe(cert.priority === 'Cortar');
      expect(row).toHaveTextContent(cert.note);
      expect(
        row.querySelector(`[data-priority="${cert.priority}"]`),
      ).not.toBeNull();
    });
  });
});
