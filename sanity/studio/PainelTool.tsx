"use client";

import {
  AddIcon,
  ClockIcon,
  DashboardIcon,
  EyeClosedIcon,
  ImageIcon,
  ImagesIcon,
  LaunchIcon,
  PackageIcon,
  StarFilledIcon,
  SyncIcon,
} from "@sanity/icons";
import { Box, Button, Card, Container, Flex, Grid, Heading, Spinner, Stack, Text } from "@sanity/ui";
import { type ComponentType, useCallback, useEffect, useState } from "react";
import { definePlugin, type Tool, useClient, useCurrentUser, useWorkspace } from "sanity";
import { IntentLink } from "sanity/router";

type Resumo = {
  produtos: number;
  destaque: number;
  indisponiveis: number;
  semFoto: number;
  avaliacoesPendentes: number;
  galeria: number;
  recentes: { _id: string; nome?: string; sku?: string; _updatedAt: string; imagem?: string }[];
};

const publicado = '!(_id in path("drafts.**"))';
const query = `{
  "produtos": count(*[_type == "produto" && ${publicado}]),
  "destaque": count(*[_type == "produto" && destaque == true && ${publicado}]),
  "indisponiveis": count(*[_type == "produto" && disponivel == false && ${publicado}]),
  "semFoto": count(*[_type == "produto" && !defined(imagens[0]) && ${publicado}]),
  "avaliacoesPendentes": count(*[_type == "avaliacao" && aprovada != true && ${publicado}]),
  "galeria": count(*[_type == "fotoGaleria" && ${publicado}]),
  "recentes": *[_type == "produto"] | order(_updatedAt desc)[0...6] {
    _id, nome, sku, _updatedAt, "imagem": imagens[0].asset->url
  }
}`;

type Indicador = {
  chave: keyof Omit<Resumo, "recentes">;
  titulo: string;
  ajuda: string;
  caminho: string;
  icon: ComponentType;
  alerta?: boolean;
};

const indicadores: Indicador[] = [
  { chave: "produtos", titulo: "Produtos publicados", ajuda: "Ver todo o catálogo", caminho: "catalogo;todos", icon: PackageIcon },
  { chave: "destaque", titulo: "Em destaque", ajuda: "Aparecem na página inicial", caminho: "catalogo;destaque", icon: StarFilledIcon },
  { chave: "avaliacoesPendentes", titulo: "Avaliações para aprovar", ajuda: "Revise antes de exibir no site", caminho: "avaliacoes;pendentes", icon: ClockIcon, alerta: true },
  { chave: "semFoto", titulo: "Produtos sem foto", ajuda: "Adicione fotos para vender melhor", caminho: "catalogo;sem-foto", icon: ImageIcon, alerta: true },
  { chave: "indisponiveis", titulo: "Indisponíveis", ajuda: "Ocultos como fora de estoque", caminho: "catalogo;indisponiveis", icon: EyeClosedIcon },
  { chave: "galeria", titulo: "Fotos na galeria", ajuda: "Ambiente e trabalhos da loja", caminho: "galeria", icon: ImagesIcon },
];

const dataCurta = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

function Painel() {
  const client = useClient({ apiVersion: "2024-01-01" });
  const user = useCurrentUser();
  const { basePath } = useWorkspace();
  const [resumo, setResumo] = useState<Resumo | null>(null);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(() => {
    setErro(false);
    client.fetch<Resumo>(query).then(setResumo).catch(() => setErro(true));
  }, [client]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const linkLista = (caminho: string) => `${basePath}/structure/${caminho}`;
  const primeiroNome = user?.name?.split(" ")[0];

  return (
    <Box padding={[4, 5, 6]} style={{ minHeight: "100%", background: "linear-gradient(180deg, #FDF6EC 0%, #FFFDF9 320px)" }}>
      <Container width={3}>
        <Stack space={6}>
          <Flex align={["flex-start", "center"]} justify="space-between" gap={4} wrap="wrap">
            <Stack space={3}>
              <Text size={1} weight="semibold" style={{ letterSpacing: "0.18em", textTransform: "uppercase", color: "#B8322C" }}>
                Painel da loja
              </Text>
              <Heading size={4} style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#2A1D14" }}>
                {primeiroNome ? `Olá, ${primeiroNome}` : "Olá"}. Veja como está o catálogo.
              </Heading>
            </Stack>
            <Flex gap={2} wrap="wrap">
              <IntentLink intent="create" params={{ type: "produto" }} style={{ textDecoration: "none" }}>
                <Button as="span" icon={AddIcon} text="Novo produto" tone="primary" />
              </IntentLink>
              <IntentLink intent="create" params={{ type: "fotoGaleria" }} style={{ textDecoration: "none" }}>
                <Button as="span" icon={ImagesIcon} text="Nova foto" mode="ghost" />
              </IntentLink>
              <Button as="a" href="/" target="_blank" rel="noreferrer" icon={LaunchIcon} text="Ver site" mode="bleed" />
            </Flex>
          </Flex>

          {erro && (
            <Card padding={4} radius={3} tone="critical" border>
              <Flex align="center" justify="space-between" gap={3}>
                <Text size={1}>Não foi possível carregar os números agora.</Text>
                <Button icon={SyncIcon} text="Tentar de novo" mode="ghost" onClick={carregar} />
              </Flex>
            </Card>
          )}

          {!resumo && !erro ? (
            <Flex justify="center" padding={6}>
              <Spinner muted />
            </Flex>
          ) : resumo ? (
            <>
              <Grid columns={[1, 2, 3]} gap={3}>
                {indicadores.map(({ chave, titulo, ajuda, caminho, icon: Icon, alerta }) => {
                  const valor = resumo[chave];
                  const destacar = Boolean(alerta && valor > 0);
                  return (
                    <Card
                      key={chave}
                      as="a"
                      href={linkLista(caminho)}
                      padding={4}
                      radius={3}
                      shadow={1}
                      tone={destacar ? "caution" : "default"}
                      style={{ textDecoration: "none" }}
                    >
                      <Flex gap={4} align="flex-start">
                        <Card padding={2} radius={2} tone={destacar ? "caution" : "transparent"} style={{ background: destacar ? undefined : "#FDF6EC" }}>
                          <Text size={3}>
                            <Icon />
                          </Text>
                        </Card>
                        <Stack space={3} flex={1}>
                          <Text size={1} muted>
                            {titulo}
                          </Text>
                          <Heading size={4} as="p" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
                            {valor}
                          </Heading>
                          <Text size={1} muted>
                            {ajuda} →
                          </Text>
                        </Stack>
                      </Flex>
                    </Card>
                  );
                })}
              </Grid>

              <Card padding={4} radius={3} shadow={1}>
                <Stack space={4}>
                  <Flex align="center" justify="space-between">
                    <Heading size={1} as="h2">
                      Editados recentemente
                    </Heading>
                    <Button icon={SyncIcon} mode="bleed" text="Atualizar" fontSize={1} onClick={carregar} />
                  </Flex>
                  {resumo.recentes.length === 0 ? (
                    <Text size={1} muted>
                      Nenhum produto cadastrado ainda.
                    </Text>
                  ) : (
                    <Stack space={1}>
                      {resumo.recentes.map((produto) => (
                        <IntentLink
                          key={produto._id}
                          intent="edit"
                          params={{ id: produto._id.replace(/^drafts\./, ""), type: "produto" }}
                          style={{ textDecoration: "none", color: "inherit" }}
                        >
                          <Card padding={2} radius={2} as="span" style={{ display: "block" }}>
                            <Flex align="center" gap={3}>
                              <Box
                                style={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: 8,
                                  overflow: "hidden",
                                  background: "#F3E6D3",
                                  flexShrink: 0,
                                  display: "grid",
                                  placeItems: "center",
                                }}
                              >
                                {produto.imagem ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img src={`${produto.imagem}?w=88&h=88&fit=crop&auto=format`} alt="" width={44} height={44} style={{ objectFit: "cover" }} />
                                ) : (
                                  <Text size={2} muted>
                                    <ImageIcon />
                                  </Text>
                                )}
                              </Box>
                              <Stack space={2} flex={1}>
                                <Text size={1} weight="semibold" textOverflow="ellipsis">
                                  {produto.nome || "Produto sem nome"}
                                </Text>
                                <Text size={0} muted>
                                  {[produto.sku && `Cód. ${produto.sku}`, produto._id.startsWith("drafts.") && "Rascunho não publicado"]
                                    .filter(Boolean)
                                    .join(" · ") || "Publicado"}
                                </Text>
                              </Stack>
                              <Text size={0} muted>
                                {dataCurta(produto._updatedAt)}
                              </Text>
                            </Flex>
                          </Card>
                        </IntentLink>
                      ))}
                    </Stack>
                  )}
                </Stack>
              </Card>
            </>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
}

export const painelTool: Tool = {
  name: "painel",
  title: "Painel",
  icon: DashboardIcon,
  component: Painel,
};

export const painelPlugin = definePlugin({
  name: "rei-das-caixas-painel",
  tools: (prev) => [painelTool, ...prev],
});
