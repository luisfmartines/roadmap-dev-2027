import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { coursesByPart, mainCourses } from '@/lib/alura';
import {
  aluraCareers,
  aluraCourses,
  aluraTotalHours,
  parts,
  site,
} from '@/lib/content';
import { progressStore, STORAGE_KEY } from '@/lib/progress';
import { AluraStudy } from './AluraStudy';

const main = mainCourses(aluraCourses);
const first = main[0]!;
const second = main[1]!;
const devops = 'devops-engineering';

function renderStudy() {
  return render(
    <AluraStudy
      sections={coursesByPart(parts, aluraCourses)}
      courses={aluraCourses}
      careers={aluraCareers}
      totalHours={aluraTotalHours}
      labels={site.alura}
      loadLabels={site.rotulos.carga}
      newTabLabel={site.rotulos.novaAba}
    />,
  );
}

const toggle = (part: string) =>
  document.getElementById(`parte-${part}-titulo`)!;
const statusOf = (name: string) =>
  within(screen.getByRole('group', { name: `Status de ${name}` }));
const careerBar = (slug: string) =>
  within(screen.getByTestId(`career-${slug}`)).getByRole('progressbar');

describe('AluraStudy', () => {
  beforeEach(() => {
    progressStore.reset();
    window.location.hash = '';
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('mostra totais, progresso geral e o próximo item', () => {
    renderStudy();
    expect(screen.getByText('43 cursos principais · 379h')).toBeInTheDocument();
    expect(screen.getByTestId('alura-progress')).toHaveTextContent(
      '0 de 43 feitos',
    );
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `Próximo curso1. ${first.name}`,
    );
  });

  it('lista todas as carreiras, com a principal em destaque e a nota de cada uma', () => {
    renderStudy();
    for (const career of aluraCareers) {
      const card = screen.getByTestId(`career-${career.slug}`);
      expect(card).toHaveTextContent(career.note);
      expect(
        within(card).getByRole('link', { name: new RegExp(career.name) }),
      ).toHaveAttribute('href', career.url);
    }
    const career = aluraCareers.find((c) => c.role === 'principal')!;
    const count = main.filter((c) => c.careers.includes(career.name)).length;
    expect(screen.getByTestId(`career-${career.slug}`)).toHaveAttribute(
      'data-principal',
    );
    expect(screen.getByTestId(`career-${career.slug}`)).toHaveTextContent(
      `0 de ${count} principais`,
    );
  });

  it('tem uma seção por parte, recolhida, menos a do próximo item', () => {
    renderStudy();
    for (const part of parts) {
      expect(document.getElementById(`parte-${part.number}`)).not.toBeNull();
      expect(toggle(part.number)).toHaveAttribute(
        'aria-expanded',
        part.number === first.partNumber ? 'true' : 'false',
      );
    }
    expect(toggle('00')).toHaveTextContent('0 de 3 feitos · 34h');
  });

  it('mostra os principais em order e o apoio num bloco recolhido', () => {
    renderStudy();
    const section = document.getElementById('parte-00')!;
    const names = (root: Element) =>
      [...root.querySelectorAll('li[id^="curso-"]')].map((li) => li.id);
    const block = within(section).getByTestId('support-courses');
    const of = (track: string) =>
      aluraCourses
        .filter((c) => c.partNumber === '00' && c.track === track)
        .map((c) => `curso-${c.id}`);

    expect(names(section)).toEqual([...of('principal'), ...of('apoio')]);
    expect(names(block)).toEqual(of('apoio'));

    const button = within(block).getByRole('button', {
      name: 'Só se travar no tópico',
    });
    const content = document.getElementById(
      button.getAttribute('aria-controls')!,
    )!;
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(content.parentElement).toHaveAttribute('inert');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(content.parentElement).not.toHaveAttribute('inert');
  });

  it('parte sem curso de apoio não mostra o bloco', () => {
    renderStudy();
    const section = document.getElementById('parte-03')!;
    expect(within(section).queryByTestId('support-courses')).toBeNull();
  });

  it('a trilha de inglês diz "carga não informada", na linha e no resumo', () => {
    renderStudy();
    expect(toggle('11')).toHaveTextContent(
      '0 de 1 feitos · carga não informada',
    );
    expect(document.getElementById('curso-ingles-para-devs')).toHaveTextContent(
      'carga não informada',
    );
  });

  it('marcar Feito atualiza a carreira, o geral e o próximo item, e salva', () => {
    progressStore.setCourse(first.id, 'done');
    renderStudy();
    expect(careerBar(devops)).toHaveAttribute('aria-valuenow', '0');

    // O segundo principal é o curso de Linux, da carreira de DevOps.
    fireEvent.click(
      statusOf(second.name).getByRole('button', { name: 'Feito' }),
    );

    expect(careerBar(devops)).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByTestId('alura-progress')).toHaveTextContent(
      '2 de 43 feitos',
    );
    expect(screen.getByTestId('next-course')).toHaveTextContent(
      `3. ${main[2]!.name}`,
    );
    expect(toggle('00')).toHaveTextContent('2 de 3 feitos');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).courses).toEqual({
      [first.id]: 'done',
      [second.id]: 'done',
    });
  });

  it('marcar um curso de apoio salva, mas não muda nenhuma conta', () => {
    renderStudy();
    const course = aluraCourses.find((c) => c.track === 'apoio')!;
    const block = within(
      document.getElementById(`parte-${course.partNumber}`)!,
    ).getByTestId('support-courses');
    fireEvent.click(
      within(block).getByRole('button', { name: 'Só se travar no tópico' }),
    );
    fireEvent.click(
      statusOf(course.name).getByRole('button', { name: 'Feito' }),
    );

    expect(document.getElementById(`curso-${course.id}`)).toHaveAttribute(
      'data-status',
      'done',
    );
    expect(progressStore.getSnapshot().courses).toEqual({
      [course.id]: 'done',
    });
    expect(screen.getByTestId('alura-progress')).toHaveTextContent(
      '0 de 43 feitos',
    );
    expect(toggle(course.partNumber)).toHaveTextContent('0 de 3 feitos');
  });

  it('"Próximo curso" abre a seção fechada, rola e foca o item', () => {
    for (const course of main.filter((c) => c.partNumber === '00')) {
      progressStore.setCourse(course.id, 'done');
    }
    renderStudy();
    const next = aluraCourses.find((c) => c.partNumber === '01')!;
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(toggle('01'));
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(screen.getByTestId('next-course'));
    expect(toggle('01')).toHaveAttribute('aria-expanded', 'true');
    const row = document.getElementById(`curso-${next.id}`)!;
    expect(row).toHaveAttribute('data-next');
    expect(row.scrollIntoView).toHaveBeenCalled();
    expect(within(row).getByRole('link')).toHaveFocus();
  });

  it('abre a seção do hash "#parte-NN"', () => {
    window.location.hash = '#parte-07';
    renderStudy();
    expect(toggle('07')).toHaveAttribute('aria-expanded', 'true');
  });

  it('troca o botão por um aviso quando todo principal está Feito', () => {
    for (const course of main) {
      progressStore.setCourse(course.id, 'done');
    }
    renderStudy();
    expect(screen.queryByTestId('next-course')).toBeNull();
    expect(screen.getByText(site.alura.topo.tudoFeito)).toBeInTheDocument();
  });
});
