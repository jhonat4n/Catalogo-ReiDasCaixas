import {
  CheckmarkCircleIcon,
  ClockIcon,
  EyeClosedIcon,
  ImageIcon,
  ImagesIcon,
  PackageIcon,
  PinIcon,
  StarFilledIcon,
  StarIcon,
  TagIcon,
  ThListIcon,
} from "@sanity/icons";
import type { StructureResolver } from "sanity/structure";

// Os ids abaixo formam os endereços usados pelos atalhos do Painel
// (ex.: /studio/structure/catalogo;destaque). Mantenha-os estáveis.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Rei das Caixas")
    .items([
      S.listItem()
        .id("catalogo")
        .title("Catálogo")
        .icon(PackageIcon)
        .child(
          S.list()
            .title("Catálogo")
            .items([
              S.listItem()
                .id("todos")
                .title("Todos os produtos")
                .icon(ThListIcon)
                .child(S.documentTypeList("produto").title("Todos os produtos")),
              S.listItem()
                .id("destaque")
                .title("Em destaque na página inicial")
                .icon(StarFilledIcon)
                .child(
                  S.documentList()
                    .title("Em destaque")
                    .schemaType("produto")
                    .filter('_type == "produto" && destaque == true'),
                ),
              S.listItem()
                .id("indisponiveis")
                .title("Indisponíveis")
                .icon(EyeClosedIcon)
                .child(
                  S.documentList()
                    .title("Indisponíveis")
                    .schemaType("produto")
                    .filter('_type == "produto" && disponivel == false'),
                ),
              S.listItem()
                .id("sem-foto")
                .title("Sem foto")
                .icon(ImageIcon)
                .child(
                  S.documentList()
                    .title("Produtos sem foto")
                    .schemaType("produto")
                    .filter('_type == "produto" && !defined(imagens[0])'),
                ),
              S.divider(),
              S.listItem()
                .id("por-categoria")
                .title("Por categoria")
                .icon(TagIcon)
                .child(
                  S.documentTypeList("categoria")
                    .title("Escolha a categoria")
                    .child((categoriaId) =>
                      S.documentList()
                        .title("Produtos da categoria")
                        .schemaType("produto")
                        .filter('_type == "produto" && categoria._ref == $categoriaId')
                        .params({ categoriaId }),
                    ),
                ),
            ]),
        ),
      S.listItem()
        .id("galeria")
        .title("Galeria de fotos")
        .icon(ImagesIcon)
        .child(S.documentTypeList("fotoGaleria").title("Fotos da galeria")),
      S.listItem()
        .id("avaliacoes")
        .title("Avaliações")
        .icon(StarIcon)
        .child(
          S.list()
            .title("Avaliações")
            .items([
              S.listItem()
                .id("pendentes")
                .title("Aguardando aprovação")
                .icon(ClockIcon)
                .child(
                  S.documentList()
                    .title("Aguardando aprovação")
                    .schemaType("avaliacao")
                    .filter('_type == "avaliacao" && aprovada != true'),
                ),
              S.listItem()
                .id("aprovadas")
                .title("Aprovadas")
                .icon(CheckmarkCircleIcon)
                .child(
                  S.documentList()
                    .title("Aprovadas")
                    .schemaType("avaliacao")
                    .filter('_type == "avaliacao" && aprovada == true'),
                ),
              S.divider(),
              S.listItem()
                .id("todas")
                .title("Todas as avaliações")
                .icon(ThListIcon)
                .child(S.documentTypeList("avaliacao").title("Todas as avaliações")),
            ]),
        ),
      S.divider(),
      S.listItem()
        .id("lojas")
        .title("Lojas")
        .icon(PinIcon)
        .child(S.documentTypeList("loja").title("Lojas")),
      S.listItem()
        .id("categorias")
        .title("Categorias")
        .icon(TagIcon)
        .child(S.documentTypeList("categoria").title("Categorias")),
    ]);
