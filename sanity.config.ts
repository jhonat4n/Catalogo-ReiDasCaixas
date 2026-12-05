import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { avaliacao } from "./sanity/schemaTypes/avaliacao";
import { dataset, projectId } from "./sanity/env";
import { categoria } from "./sanity/schemaTypes/categoria";
import { fotoGaleria } from "./sanity/schemaTypes/fotoGaleria";
import { loja } from "./sanity/schemaTypes/loja";
import { produto } from "./sanity/schemaTypes/produto";
import { painelPlugin } from "./sanity/studio/PainelTool";
import StudioIcon from "./sanity/studio/StudioIcon";
import { structure } from "./sanity/studio/structure";
import { studioTheme } from "./sanity/studio/theme";

export default defineConfig({
  basePath: "/studio",
  name: "rei-das-caixas",
  title: "Rei das Caixas",
  icon: StudioIcon,
  projectId,
  dataset,
  theme: studioTheme,
  plugins: [painelPlugin(), structureTool({ title: "Conteúdo", structure })],
  schema: {
    types: [produto, loja, categoria, fotoGaleria, avaliacao],
  },
});
