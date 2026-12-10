import { BadRequestException } from '@nestjs/common';
import { McpDivinationService } from './mcp-divination.service';

describe('McpDivinationService', () => {
  const service = new McpDivinationService();

  it('casts a 3-coin IChing Luc Hao hexagram using real engine calculations', () => {
    const res = service.castIChingCoins({
      question: 'Tháng này có nên chuyển việc không?',
      castDate: '2026-12-10',
      castTime: '09:30',
    });

    expect(res.reading.primaryHexagram?.nameVi).toBeTruthy();
    expect(res.reading.lines).toHaveLength(6);
    expect(res.reading.canChi).toBeTruthy();
    expect(res.reading.analysis).toBeTruthy();
    expect(res.savePayload.app).toBe('iching');
    expect(res.savePayload.type).toBe('luc-hao');
    expect(res.savePayload.data.lines).toHaveLength(6);
  });

  it('builds exact reproducible IChing Luc Hao hexagram from 6 line values', () => {
    const res = service.buildIChingFromLines({
      question: 'Xem công việc sắp tới',
      lines: [7, 8, 9, 7, 6, 8],
      castDate: '2026-12-10',
      castTime: '10:00',
    });

    expect(res.reading.movingLines).toEqual([3, 5]);
    expect(res.reading.changedHexagram?.nameVi).toBeTruthy();
    expect(res.reading.palaceInfo).toBeTruthy();

    expect(() =>
      service.buildIChingFromLines({
        question: 'Invalid lines',
        lines: [7, 8, 9],
      }),
    ).toThrow(BadRequestException);
  });

  it('casts Mai Hoa Dich So in both time and serial modes', () => {
    const byNumbers = service.castIChingMaiHoa({
      question: 'Xem hướng đầu tư năm nay',
      mode: 'numbers',
      serial: '1986',
    });
    expect(byNumbers.reading.primaryHexagram?.nameVi).toBeTruthy();
    expect(byNumbers.reading.queHo?.nameVi).toBeTruthy();
    expect(byNumbers.reading.changedHexagram?.nameVi).toBeTruthy();
    expect(byNumbers.savePayload.type).toBe('mai-hoa');

    const byTime = service.castIChingMaiHoa({
      question: 'Việc hôm nay thế nào?',
      mode: 'time',
      dateStr: '2026-12-10',
      timeStr: '08:15',
    });
    expect(byTime.reading.lunarInfo).toBeTruthy();
  });

  it('draws unique Tarot cards for a spread with Elemental Dignities', () => {
    const draw = service.drawTarotSpread({
      question: 'Tổng quan sự nghiệp 3 tháng tới',
      spreadId: 'ppf',
      perspective: 'career',
    });

    expect(draw.reading.spreadId).toBe('ppf');
    expect(draw.reading.cards).toHaveLength(3);
    const ids = new Set(draw.reading.cards.map((c) => c.id));
    expect(ids.size).toBe(3);
    expect(draw.reading.elementalDignities).toBeTruthy();
    expect(draw.savePayload.app).toBe('tarot');
    expect(draw.savePayload.type).toBe('ppf');
  });

  it('calculates TuVi natal chart and 12-month annual forecast accurately', () => {
    const natal = service.calculateTuViChart({
      name: 'Nguyễn Phi Hoàng Vũ',
      birthDate: '1996-04-06',
      birthHourIndex: 3,
      gender: 'Nam',
      viewYear: 2026,
    });

    expect(natal.chart.palaces).toHaveLength(12);
    expect(natal.chart.cucName).toBeTruthy();
    expect(natal.chart.menhCung).toBeTruthy();
    expect(natal.savePayload.app).toBe('tuvi');
    expect(natal.savePayload.type).toBe('natal');

    const annual = service.calculateTuViAnnualForecast({
      name: 'Nguyễn Phi Hoàng Vũ',
      birthDate: '1996-04-06',
      birthHourIndex: 3,
      gender: 'Nam',
      targetYear: 2026,
    });

    expect(annual.targetYear).toBe(2026);
    expect(annual.months).toHaveLength(12);
    expect(typeof annual.annualOverallScore100).toBe('number');
    expect(annual.annualDomainGuidance).toBeTruthy();
  });
});
