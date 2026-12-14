import test from 'node:test';
import assert from 'node:assert/strict';
import { BTS_ARTICLES, PORTFOLIO_WORKS } from '../data/portfolioData';
import {
  clampSplitPercent,
  estimateProjectScope,
  filterArticles,
  filterWorks,
  formatTimecode,
  generateBookingReference,
  getAdjacentWorkId,
  parseInstagramPostUrl,
  validateBookingForm,
  validateMediaImport,
} from './portfolioLogic';

test('filterWorks filters by Pinned, category, and search query', () => {
  const all = filterWorks(PORTFOLIO_WORKS, 'All');
  assert.equal(all.length, PORTFOLIO_WORKS.length);

  const pinned = filterWorks(PORTFOLIO_WORKS, 'Pinned');
  assert.equal(pinned.length, 3);
  assert.ok(pinned.every((w) => w.pinned));

  const videography = filterWorks(PORTFOLIO_WORKS, 'Videography');
  assert.ok(videography.length >= 2);
  assert.ok(videography.every((w) => w.category === 'Videography'));

  const searched = filterWorks(PORTFOLIO_WORKS, 'All', 'Munnar');
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'highland-first-light');
});

test('getAdjacentWorkId wraps cleanly forward and backward', () => {
  const firstId = PORTFOLIO_WORKS[0].id;
  const lastId = PORTFOLIO_WORKS[PORTFOLIO_WORKS.length - 1].id;

  assert.equal(getAdjacentWorkId(PORTFOLIO_WORKS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentWorkId(PORTFOLIO_WORKS, lastId, 'next'), firstId);
  assert.equal(getAdjacentWorkId([], firstId, 'next'), null);
});

test('formatTimecode and clampSplitPercent handle boundaries safely', () => {
  assert.equal(formatTimecode(0), '00:00');
  assert.equal(formatTimecode(48), '00:48');
  assert.equal(formatTimecode(125), '02:05');
  assert.equal(formatTimecode(-4), '00:00');

  assert.equal(clampSplitPercent(0), 5);
  assert.equal(clampSplitPercent(100), 95);
  assert.equal(clampSplitPercent(52.4), 52);
  assert.equal(clampSplitPercent(Number.NaN), 50);
});

test('filterArticles respects category and saved bookmark filter', () => {
  const onSet = filterArticles(BTS_ARTICLES, 'On Set', [], false);
  assert.ok(onSet.length >= 1);
  assert.ok(onSet.every((a) => a.category === 'On Set'));

  const bookmarkedId = BTS_ARTICLES[1].id;
  const savedOnly = filterArticles(BTS_ARTICLES, 'All', [bookmarkedId], true);
  assert.equal(savedOnly.length, 1);
  assert.equal(savedOnly[0].id, bookmarkedId);
});

test('validateBookingForm catches missing and invalid fields without silent fallbacks', () => {
  const invalidErrors = validateBookingForm(
    {
      clientName: 'A',
      email: 'not-an-email',
      projectType: 'Photography',
      budgetTier: 'Editorial (₹45k – ₹1L)',
      shootDate: '2026-01-01',
      isRemote: false,
      location: '',
      brief: 'Too short',
    },
    '2026-12-14'
  );

  assert.ok(invalidErrors.clientName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.shootDate);
  assert.ok(invalidErrors.location);
  assert.ok(invalidErrors.brief);

  const validRemoteErrors = validateBookingForm(
    {
      clientName: 'Rohan Nair',
      email: 'rohan@studio.in',
      projectType: 'Photo & Video Editing',
      budgetTier: 'Editorial (₹45k – ₹1L)',
      shootDate: '2026-12-22',
      isRemote: true,
      location: '',
      brief: 'Looking for DaVinci color grading and sound design for a 60-second launch film.',
    },
    '2026-12-14'
  );

  assert.deepEqual(validRemoteErrors, {});
});

test('estimateProjectScope and generateBookingReference produce expected formats', () => {
  const scope = estimateProjectScope('Photo & Video Editing', 'Starter (₹20k – ₹45k)');
  assert.equal(scope.turnaround, '48–72 hours');

  const ref = generateBookingReference(new Date('2026-12-14T12:00:00Z'), 42);
  assert.equal(ref, 'AK-2026-0042');
});

test('parseInstagramPostUrl parses reel and post URLs and rejects invalid URLs', () => {
  const reel = parseInstagramPostUrl('https://www.instagram.com/mr_malickan/reel/C8xYz12AbCd/?hl=en');
  assert.ok(reel);
  assert.equal(reel.kind, 'reel');
  assert.equal(reel.shortcode, 'C8xYz12AbCd');
  assert.equal(reel.embedUrl, 'https://www.instagram.com/reel/C8xYz12AbCd/embed/');

  const post = parseInstagramPostUrl('https://instagram.com/p/D12345_abc/');
  assert.ok(post);
  assert.equal(post.kind, 'post');
  assert.equal(post.embedUrl, 'https://www.instagram.com/p/D12345_abc/embed/');

  assert.equal(parseInstagramPostUrl('https://www.instagram.com/mr_malickan/?hl=en'), null);
  assert.equal(parseInstagramPostUrl('not a url'), null);
});

test('validateMediaImport validates title and requires either file or Instagram post URL', () => {
  const invalid = validateMediaImport({
    title: 'A',
    instagramPostUrl: 'https://example.com',
    hasUploadedFile: false,
  });
  assert.ok(invalid.title);
  assert.ok(invalid.source);

  const validWithIg = validateMediaImport({
    title: 'Kochi Night Reel',
    instagramPostUrl: 'https://www.instagram.com/reel/C9abcDEF123/',
    hasUploadedFile: false,
  });
  assert.deepEqual(validWithIg, {});

  const validWithFile = validateMediaImport({
    title: 'Monsoon Portrait',
    instagramPostUrl: '',
    hasUploadedFile: true,
  });
  assert.deepEqual(validWithFile, {});
});

