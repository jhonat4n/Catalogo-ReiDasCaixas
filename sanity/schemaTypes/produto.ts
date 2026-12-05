import { PackageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const produto = defineType({
  name: "produto",
  title: "Produto",
  type: "document",
  icon: PackageIcon,
  groups: [
    { name: "principal", title: "Informações", default: true },
    { name: "fotos", title: "Fotos" },
    { name: "venda", title: "Preço e disponibilidade" },
  ],
  orderings: [
    { title: "Nome (A–Z)", name: "nomeAsc", by: [{ field: "nome", direction: "asc" }] },
    { title: "Menor preço", name: "precoAsc", by: [{ field: "preco", direction: "asc" }] },
    { title: "Editados recentemente", name: "recentes", by: [{ field: "_updatedAt", direction: "desc" }] },
  ],
  fields: [
    defineField({
      name: "sku",
      group: "principal",
      title: "Código / SKU",
      type: "string",
      description: "Código usado para identificar a peça no catálogo e nos atendimentos via WhatsApp.",
      validation: (rule) => rule.custom(async (value, context) => {
        if (typeof value !== "string" || !value.trim()) return true;
        const client = context.getClient({ apiVersion: "2024-01-01" });
        const duplicate = await client.fetch<boolean>(
          `count(*[_type == "produto" && sku == $sku && _id != $id && _id != $draftId]) > 0`,
          { sku: value.trim(), id: context.document?._id, draftId: `drafts.${context.document?._id}` },
        );
        return duplicate ? "Este Código / SKU já está sendo usado por outro produto." : true;
      }),
    }),
    defineField({
      name: "unidadesDisponiveis",
      group: "venda",
      title: "Unidades disponíveis",
      type: "array",
      description: "Obrigatório. Marque pelo menos uma unidade onde este produto está disponível.",
      of: [{ type: "string" }],
      options: {
        list: ["Eldorado", "BH Centro"],
        layout: "grid",
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "nome",
      group: "principal",
      title: "Nome",
      type: "string",
      description: "Obrigatório. Este nome será exibido no catálogo.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      group: "principal",
      title: "Endereço do produto (slug)",
      type: "slug",
      description: "Obrigatório. Use Gerar para criar o endereço a partir do nome do produto.",
      options: { source: "nome", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categoria",
      group: "principal",
      title: "Categoria",
      type: "reference",
      description: "Obrigatório. Escolha uma categoria já cadastrada.",
      to: [{ type: "categoria" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "descricao",
      group: "principal",
      title: "Descrição",
      type: "text",
      rows: 5,
      description: "Obrigatório. Explique os detalhes e características do produto.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "preco",
      group: "venda",
      title: "Preço",
      type: "number",
      description: "Opcional. Informe o preço em reais, sem digitar o símbolo R$.",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "imagens",
      group: "fotos",
      title: "Fotos do produto",
      type: "array",
      description: "Opcional. Adicione uma ou mais fotos: use o botão deste campo para selecionar ou enviar imagens. Arraste cada foto para mudar a ordem.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Descrição da imagem (acessibilidade)",
              type: "string",
              description: "Descreva o que aparece na foto para pessoas que usam leitor de tela.",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "disponivel",
      group: "venda",
      title: "Disponível",
      description: "Desmarque quando a peça estiver fora de estoque.",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "destaque",
      group: "venda",
      title: "Destaque",
      description: "Marque para exibir a peça na seção de destaques da página inicial.",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "nome", media: "imagens.0", sku: "sku", categoria: "categoria.nome", disponivel: "disponivel", destaque: "destaque" },
    prepare({ title, media, sku, categoria, disponivel, destaque }) {
      const details = [destaque ? "★ Destaque" : undefined, disponivel === false ? "Indisponível" : undefined, sku ? `Código: ${sku}` : undefined, categoria]
        .filter(Boolean)
        .join(" · ");
      return {
        title: title || "Produto sem nome",
        media,
        subtitle: details || "Sem código ou categoria informados",
      };
    },
  },
});
