/* Spotify IFrame API: https://developer.spotify.com/documentation/embeds/references/iframe-api
 * Nenhum áudio local. Sem relógio simulado e sem reprodução ao escolher álbum.
 */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const data = $("album-data");
  const player = $("spotify-player");
  if (!data || !player) return;
  const albums = JSON.parse(data.textContent);
  const choices = Array.from(document.querySelectorAll("[data-disc]"));
  const play = $("toggle-play"), status = $("playback-status");
  const record = $("vinyl-disc"), led = $("turntable-led"), trackbar = $("trackbar");
  const shelf = $("disc-track"), shelfPrevious = $("shelf-prev"), shelfNext = $("shelf-next");
  let selected = 0, controller = null, ready = false, playing = false, mode = "loading", timeout;
  const albumUrl = album => "https://open.spotify.com/album/" + album.id;
  const embedUrl = album => "https://open.spotify.com/embed/album/" + album.id + "?utm_source=generator";
  const formatTime = milliseconds => {
    const seconds = Math.floor(milliseconds / 1000);
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  };

  function setPlaying(value, label) {
    playing = value === true;
    record.classList.toggle("playing", playing);
    led.classList.toggle("on", playing);
    play.classList.toggle("is-playing", playing);
    play.setAttribute("aria-label", playing ? "Pausar no Spotify" : "Reproduzir no Spotify");
    $("record-state").textContent = label || (playing ? "Tocando pelo Spotify" : "Vinil em repouso");
    $("player-label").lastChild.textContent = playing ? " AGORA TOCANDO · SPOTIFY" : " ÁLBUM SELECIONADO";
  }

  function resetProgress() {
    trackbar.hidden = true;
    $("player-current").textContent = "";
    $("player-duration").textContent = "";
    $("player-progress").value = 0;
  }

  function updateShelf() {
    const max = shelf.scrollWidth - shelf.clientWidth;
    shelfPrevious.disabled = max <= 2 || shelf.scrollLeft <= 4;
    shelfNext.disabled = max <= 2 || shelf.scrollLeft >= max - 2;
  }
  function scrollShelf(direction) {
    shelf.scrollBy({left: direction * shelf.clientWidth * .8,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  shelf.addEventListener("scroll", updateShelf, {passive: true});
  shelfPrevious.addEventListener("click", () => scrollShelf(-1));
  shelfNext.addEventListener("click", () => scrollShelf(1));
  if (typeof ResizeObserver === "function") new ResizeObserver(updateShelf).observe(shelf);
  else window.addEventListener("resize", updateShelf);
  updateShelf();

  function fallback(reason) {
    if (mode === "fallback") return;
    mode = "fallback";
    ready = false;
    if (controller) {
      try { controller.pause(); controller.destroy(); } catch (_) { /* O link externo permanece disponível. */ }
      controller = null;
    }
    window.clearTimeout(timeout);
    setPlaying(false, "Estado de reprodução indisponível");
    resetProgress();
    play.disabled = true;
    const frame = document.createElement("iframe");
    frame.title = "Player oficial do Spotify — " + albums[selected].title;
    frame.src = embedUrl(albums[selected]);
    frame.width = "100%";
    frame.height = "152";
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    player.replaceChildren(frame);
    status.textContent = reason + " Use os controles do player oficial ou abra o álbum no Spotify.";
  }

  function selectAlbum(index) {
    if (!Number.isInteger(index) || index < 0 || index >= albums.length || index === selected) return;
    selected = index;
    const album = albums[selected];
    $("album-title").textContent = album.title;
    $("album-meta").textContent = album.artist + " · " + album.year + " · " + album.genre;
    $("album-note").textContent = album.note;
    $("spotify-open").href = albumUrl(album);
    choices.forEach((choice, i) => {
      choice.setAttribute("aria-pressed", String(i === selected));
      choice.querySelector(".record-action").textContent = i === selected ? "Selecionado" : "Escolher disco";
    });
    setPlaying(false);
    resetProgress();
    if (controller) {
      try {
        controller.pause();
        controller.loadEntity(albumUrl(album));
        status.textContent = album.title + " selecionado. Inicie a reprodução quando quiser.";
      } catch (_) { fallback("Não foi possível controlar a troca pela API."); }
    } else if (mode === "fallback") {
      const frame = player.querySelector("iframe");
      frame.title = "Player oficial do Spotify — " + album.title;
      frame.src = embedUrl(album);
      status.textContent = album.title + " selecionado. Use os controles do Spotify para ouvir.";
    } else {
      status.textContent = "Preparando " + album.title + " no Spotify…";
    }
    choices[selected].scrollIntoView({block: "nearest", inline: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  choices.forEach(choice => {
    choice.disabled = false;
    choice.addEventListener("click", () => selectAlbum(Number(choice.dataset.disc)));
  });
  $("previous-disc").addEventListener("click", () => selectAlbum((selected + albums.length - 1) % albums.length));
  $("next-disc").addEventListener("click", () => selectAlbum((selected + 1) % albums.length));
  $("previous-disc").disabled = false;
  $("next-disc").disabled = false;
  play.addEventListener("click", () => {
    if (!controller || !ready) return;
    try {
      if (playing) controller.pause();
      else controller.play();
      // O clique envia um comando; somente playback_update pode iniciar a animação.
      status.textContent = "Comando enviado ao Spotify. Se necessário, use os controles do player oficial.";
    } catch (_) { fallback("O controle pela API ficou indisponível."); }
  });

  window.onSpotifyIframeApiReady = api => {
    if (mode === "fallback" || controller) return;
    if (!api || typeof api.createController !== "function") { fallback("A API do Spotify não respondeu."); return; }
    try {
      api.createController($("spotify-embed"), {url: albumUrl(albums[selected]), width: "100%", height: 152}, embedController => {
        if (mode === "fallback") { embedController.destroy(); return; }
        controller = embedController;
        const frame = player.querySelector("iframe");
        if (frame) frame.title = "Player oficial do Spotify";
        controller.addListener("ready", () => {
          if (mode === "fallback") return;
          ready = true;
          mode = "ready";
          window.clearTimeout(timeout);
          play.disabled = false;
          status.textContent = "Spotify pronto. Use os controles para ouvir.";
        });
        controller.addListener("playback_update", event => {
          if (mode === "fallback") return;
          const state = event && event.data;
          // Ausência de estado booleano explícito nunca significa que está tocando.
          if (!state || typeof state.isPaused !== "boolean" || typeof state.isBuffering !== "boolean") return;
          const active = state.isPaused === false && state.isBuffering === false;
          setPlaying(active, state.isBuffering ? "Spotify carregando a faixa…" : undefined);
          if (Number.isFinite(state.duration) && state.duration > 0 && Number.isFinite(state.position) && state.position >= 0) {
            $("player-progress").max = state.duration;
            $("player-progress").value = Math.min(state.duration, state.position);
            $("player-current").textContent = formatTime(state.position);
            $("player-duration").textContent = formatTime(state.duration);
            trackbar.hidden = false;
          } else resetProgress();
          status.textContent = active ? "Tocando pelo Spotify." : state.isBuffering ? "Spotify carregando a faixa…" : "Reprodução pausada no Spotify.";
        });
      });
    } catch (_) { fallback("Não foi possível iniciar a API do Spotify."); }
  };
  timeout = window.setTimeout(() => fallback("A conexão com a API do Spotify demorou a responder."), 15000);
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.async = true;
  script.onerror = () => fallback("A conexão com a API do Spotify não está disponível.");
  document.head.appendChild(script);
})();
