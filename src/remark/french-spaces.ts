// French puts a space before : ; ! ? and inside « ». Without this, a line can
// break there and start with the punctuation. Writers type normal spaces.

type Node = {type: string; value?: string; children?: Node[]};

export function keepTogether(text: string): string {
  return text.replace(/ (?=[:;!?»])/g, '\u00a0').replace(/« /g, '«\u00a0');
}

function fix(node: Node): void {
  if (node.type === 'text' && node.value) node.value = keepTogether(node.value);
  node.children?.forEach(fix);
}

export default function frenchSpaces() {
  return (tree: Node, file: {path?: string}): void => {
    if (file.path?.includes('/i18n/fr/')) fix(tree);
  };
}
