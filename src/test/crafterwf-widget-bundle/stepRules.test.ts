import { describe, expect, it } from 'vitest';

import {
  CONTENT_RULE_BLOCKED_MESSAGE,
  defaultContentRule,
  defaultRoleRule,
  evaluateContentRule,
  evaluateRoleRule,
  evaluateStepMove,
  hasConfiguredContentRule,
  hasConfiguredRoleRule,
  pathMatchesPattern,
  ROLE_RULE_BLOCKED_MESSAGE,
  StepContentRule,
  StepRoleRule
} from '../../crafterwf-widget-bundle/stepRules';

const allowed = { allowed: true };
const roleBlocked = { allowed: false, message: ROLE_RULE_BLOCKED_MESSAGE };
const contentBlocked = { allowed: false, message: CONTENT_RULE_BLOCKED_MESSAGE };

const roleRule = (mode: StepRoleRule['mode'], roles: string[]): StepRoleRule => ({ mode, roles });
const contentRule = (pathPatterns: string[], contentTypes: string[] = []): StepContentRule => ({
  mode: 'any',
  pathPatterns,
  contentTypes
});

describe('default rules', () => {
  it('lets everybody in', () => {
    expect(defaultRoleRule()).toEqual({ mode: 'all', roles: [] });
  });

  it('lets all content in', () => {
    expect(defaultContentRule()).toEqual({ mode: 'all', pathPatterns: [], contentTypes: [] });
  });
});

describe('pathMatchesPattern', () => {
  it.each(['', '   '])('never matches the empty pattern %j', (pattern) => {
    expect(pathMatchesPattern('/site/website/index.xml', pattern)).toBe(false);
  });

  it.each(['*', '**', '/*'])('matches every path with %s', (pattern) => {
    expect(pathMatchesPattern('/site/website/a/b/index.xml', pattern)).toBe(true);
  });

  describe('suffix /**', () => {
    it('matches the folder itself and everything below it', () => {
      expect(pathMatchesPattern('/site/website', '/site/website/**')).toBe(true);
      expect(pathMatchesPattern('/site/website/a/b/index.xml', '/site/website/**')).toBe(true);
    });

    it('does not match a sibling sharing the prefix', () => {
      expect(pathMatchesPattern('/site/websites/index.xml', '/site/website/**')).toBe(false);
    });
  });

  describe('suffix /*', () => {
    it('matches direct children only', () => {
      expect(pathMatchesPattern('/site/components/teaser.xml', '/site/components/*')).toBe(true);
      expect(pathMatchesPattern('/site/components/a/teaser.xml', '/site/components/*')).toBe(false);
    });

    it('does not match a sibling sharing the prefix', () => {
      expect(pathMatchesPattern('/site/components2/teaser.xml', '/site/components/*')).toBe(false);
    });
  });

  describe('wildcards inside the pattern', () => {
    it('lets * match within one segment', () => {
      expect(pathMatchesPattern('/site/website/news/index.xml', '/site/website/*/index.xml')).toBe(true);
      expect(pathMatchesPattern('/site/website/a/b/index.xml', '/site/website/*/index.xml')).toBe(false);
    });

    it('lets ** match across segments', () => {
      expect(pathMatchesPattern('/site/website/a/b/index.xml', '/site/website/**/index.xml')).toBe(true);
    });

    it('matches a file name pattern', () => {
      expect(pathMatchesPattern('/static-assets/images/logo.png', '/static-assets/images/*.png')).toBe(true);
      expect(pathMatchesPattern('/static-assets/images/logo.jpg', '/static-assets/images/*.png')).toBe(false);
    });

    it('treats a dot literally', () => {
      expect(pathMatchesPattern('/site/website/indexAxml', '/site/website/*.xml')).toBe(false);
    });
  });

  describe('pattern without wildcard', () => {
    it('matches the path itself and everything below it', () => {
      expect(pathMatchesPattern('/site/website', '/site/website')).toBe(true);
      expect(pathMatchesPattern('/site/website/a/index.xml', '/site/website')).toBe(true);
    });

    it('does not match a sibling sharing the prefix', () => {
      expect(pathMatchesPattern('/site/websites', '/site/website')).toBe(false);
    });
  });

  it('adds a missing leading slash to path and pattern', () => {
    expect(pathMatchesPattern('site/website/index.xml', 'site/website/**')).toBe(true);
  });

  it('trims path and pattern', () => {
    expect(pathMatchesPattern(' /site/website/index.xml ', ' /site/website/** ')).toBe(true);
  });
});

describe('evaluateRoleRule', () => {
  it('allows everybody without a rule', () => {
    expect(evaluateRoleRule(undefined, [])).toEqual(allowed);
  });

  it('allows everybody in mode all', () => {
    expect(evaluateRoleRule(roleRule('all', ['reviewers']), [])).toEqual(allowed);
  });

  it.each(['include', 'exclude'] as const)('allows everybody in mode %s without roles', (mode) => {
    expect(evaluateRoleRule(roleRule(mode, []), ['authors'])).toEqual(allowed);
  });

  it('allows a user with an included role', () => {
    expect(evaluateRoleRule(roleRule('include', ['reviewers', 'admins']), ['authors', 'admins'])).toEqual(allowed);
  });

  it('refuses a user without an included role', () => {
    expect(evaluateRoleRule(roleRule('include', ['reviewers']), ['authors'])).toEqual(roleBlocked);
  });

  it('refuses a user with an excluded role', () => {
    expect(evaluateRoleRule(roleRule('exclude', ['authors']), ['authors'])).toEqual(roleBlocked);
  });

  it('allows a user without an excluded role', () => {
    expect(evaluateRoleRule(roleRule('exclude', ['authors']), ['reviewers'])).toEqual(allowed);
  });

  it('compares roles case-insensitively', () => {
    expect(evaluateRoleRule(roleRule('include', ['Reviewers']), ['REVIEWERS'])).toEqual(allowed);
    expect(evaluateRoleRule(roleRule('exclude', ['Authors']), ['authors'])).toEqual(roleBlocked);
  });
});

describe('evaluateContentRule', () => {
  it('allows all content without a rule', () => {
    expect(evaluateContentRule(undefined, ['/site/a.xml'], ['/page/a'])).toEqual(allowed);
  });

  it('allows all content in mode all', () => {
    expect(evaluateContentRule({ ...contentRule(['/static-assets/**']), mode: 'all' }, ['/site/a.xml'], [])).toEqual(
      allowed
    );
  });

  it('allows all content when mode any has neither patterns nor types', () => {
    expect(evaluateContentRule(contentRule([], []), ['/site/a.xml'], [])).toEqual(allowed);
  });

  it('allows a package without content', () => {
    expect(evaluateContentRule(contentRule(['/static-assets/**']), [], [])).toEqual(allowed);
  });

  it('allows content matching a path pattern', () => {
    expect(evaluateContentRule(contentRule(['/site/website/**']), ['/site/website/index.xml'], [''])).toEqual(allowed);
  });

  it('allows content matching a content type', () => {
    expect(evaluateContentRule(contentRule([], ['/page/article']), ['/site/a.xml'], ['/page/article'])).toEqual(
      allowed
    );
  });

  it('matches a configured type against the end of the content type', () => {
    expect(evaluateContentRule(contentRule([], ['article']), ['/site/a.xml'], ['/page/article'])).toEqual(allowed);
  });

  it('pairs each path with the content type at the same position', () => {
    const rule = contentRule(['/static-assets/**'], ['/page/article']);
    expect(evaluateContentRule(rule, ['/site/a.xml', '/static-assets/b.png'], ['/page/article', ''])).toEqual(allowed);
    expect(evaluateContentRule(rule, ['/site/a.xml', '/site/b.xml'], ['/page/article', '/page/news'])).toEqual(
      contentBlocked
    );
  });

  it('refuses the package as soon as one item matches neither path nor type', () => {
    expect(
      evaluateContentRule(contentRule(['/site/website/**']), ['/site/website/a.xml', '/site/components/b.xml'], [])
    ).toEqual(contentBlocked);
  });

  it('does not match a missing content type', () => {
    expect(evaluateContentRule(contentRule([], ['/page/article']), ['/site/a.xml'], [])).toEqual(contentBlocked);
  });
});

describe('evaluateStepMove', () => {
  const blockingContentRule = contentRule(['/static-assets/**']);

  it('reports the role rule first when both refuse', () => {
    expect(
      evaluateStepMove(roleRule('include', ['reviewers']), blockingContentRule, ['authors'], ['/site/a.xml'], [])
    ).toEqual(roleBlocked);
  });

  it('checks the content rule once the role rule allows', () => {
    expect(
      evaluateStepMove(roleRule('include', ['authors']), blockingContentRule, ['authors'], ['/site/a.xml'], [])
    ).toEqual(contentBlocked);
  });

  it('allows the move when both rules allow', () => {
    expect(evaluateStepMove(undefined, undefined, [], ['/site/a.xml'], [])).toEqual(allowed);
  });
});

describe('hasConfiguredRoleRule', () => {
  it('is false without a rule and for mode all', () => {
    expect(hasConfiguredRoleRule()).toBe(false);
    expect(hasConfiguredRoleRule(roleRule('all', ['authors']))).toBe(false);
  });

  it('is false without roles', () => {
    expect(hasConfiguredRoleRule(roleRule('include', []))).toBe(false);
  });

  it.each(['include', 'exclude'] as const)('is true for mode %s with roles', (mode) => {
    expect(hasConfiguredRoleRule(roleRule(mode, ['authors']))).toBe(true);
  });
});

describe('hasConfiguredContentRule', () => {
  it('is false without a rule and for mode all', () => {
    expect(hasConfiguredContentRule()).toBe(false);
    expect(hasConfiguredContentRule({ ...contentRule(['/site/**']), mode: 'all' })).toBe(false);
  });

  it('is false for mode any without patterns and types', () => {
    expect(hasConfiguredContentRule(contentRule([], []))).toBe(false);
  });

  it('is true for mode any with a pattern or a type', () => {
    expect(hasConfiguredContentRule(contentRule(['/site/**']))).toBe(true);
    expect(hasConfiguredContentRule(contentRule([], ['/page/article']))).toBe(true);
  });
});
