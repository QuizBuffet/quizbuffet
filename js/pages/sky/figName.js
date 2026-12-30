// The visible name of a figure: an asterism has its own name, a constellation its IAU name.
import { t } from '../../i18n/t.js';

export function figName(f) {
  return f.kind === 'ast' ? t(`sky.ast.${f.id}`) : t(`sky.con.${f.con}`);
}
