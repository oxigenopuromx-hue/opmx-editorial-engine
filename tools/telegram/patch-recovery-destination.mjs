// Apply to the Code nodes of the published Telegram receiver.
// Scope and rollout gates are documented in editorial-engine issue #95.
export function patchRecoveryDestination(nodes) {
  const normalizer = "Normalizar entrada Telegram";
  const resolver = "Resolver paquete Telegram";
  const invalid = "  if(looksCommand&&!valid)return";
  const hint = "Si ya tienes una vista de recuperación, usa /opciones crear literal OPURO para cambiar a OPURO. Conserva la acción y modalidad de tu vista: crear o actualizar, literal o editorial. Envía /listo para generar la vista nueva y confirma con el comando que muestre el bot. En un paquete nuevo usa /publicar OPURO o /borrador OPURO antes de /listo.";
  const guidance = "  if(/^\\/opciones[ \\t]+(?:publicar|borrador)(?:[ \\t]|$)/i.test(command))return {...identity,kind:'REJECTED',has_file:false,reply_text:"+JSON.stringify(hint)+"};\n";
  const read = name => {
    const matches = nodes.filter(node => node.name === name);
    if (matches.length !== 1 || typeof matches[0].parameters?.jsCode !== "string") throw Error(`Expected one Code node named ${name}`);
    return matches[0].parameters.jsCode;
  };
  const normal = read(normalizer);
  if (normal.split(invalid).length !== 2 || normal.includes(hint)) throw Error("Unexpected normalizer baseline");
  const lines = read(resolver).split("\n");
  const candidates = lines.filter(line => line.includes("if(x.recovery_session&&x.kind==='TEXT'") && line.includes("isMode") && line.includes("Para actualizar una nota existente usa /opciones actualizar."));
  const policy = lines.filter(line => line.includes("const needsPolicy="));
  if (candidates.length !== 1 || policy.length !== 1 || lines.indexOf(candidates[0]) <= lines.indexOf(policy[0])) throw Error("Unexpected resolver baseline");
  const branch = candidates[0].replace("typeof x.text", "x.mode_attested===true&&typeof x.text").replace("Para actualizar una nota existente usa /opciones actualizar.", "Para actualizar una nota existente usa /opciones actualizar literal DESTINO o /opciones actualizar editorial DESTINO. Después envía /listo para generar la vista nueva y confirma con el comando que muestre el bot.");
  lines.splice(lines.indexOf(candidates[0]), 1);
  lines.splice(lines.indexOf(policy[0]), 0, branch);
  return {
    [normalizer]: normal.replace(invalid, guidance + invalid),
    [resolver]: lines.join("\n"),
  };
}
