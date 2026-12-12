    // =========================================================================
    // DATA LAYER (Template literals used throughout for safe Italian apostrophes)
    // =========================================================================

    const STREAMS_DATA = [
      {
        id: `gm_moro`,
        name: `GM Luca Moroni`,
        titleBadge: `GM · 4× Campione Italiano`,
        handle: `@gm_moro`,
        region: `it`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/gm_moro`,
        ytDomain: `youtube.com/@gm_moro`,
        notes: `4 volte Campione Italiano Assoluto (2017, 2022, 2023, 2025). Live ogni martedì dalle 16:30 su Titled Tuesday e Freestyle Chess.`
      },
      {
        id: `nicolochess`,
        name: `Nicolò Chess`,
        titleBadge: `Streamer & Coach`,
        handle: `@Scacchipertutti`,
        region: `it`,
        platform: `youtube`,
        secondaryPlatform: `twitch`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@Scacchipertutti`,
        ytDomain: `youtube.com/@Scacchipertutti`,
        notes: `Streaming Titled Tuesday, Speedrun Rapid su Chess.com e lezioni sul Metodo del Picchio. 7.42K iscritti su YouTube.`
      },
      {
        id: `hikaru`,
        name: `GM Hikaru Nakamura`,
        titleBadge: `Super GM · Blitz Icon`,
        handle: `@GMHikaru`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/gmhikaru`,
        ytDomain: `youtube.com/@GMHikaru`,
        notes: `Numero 1 al mondo per continuità nello streaming blitz/bullet, commento live dei grandi eventi FIDE e Titled Tuesday.`
      },
      {
        id: `chessburger`,
        name: `chessburger TV`,
        titleBadge: `Community & Recap Show`,
        handle: `@chessburgerTV`,
        region: `it`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chessburger_tv`,
        ytDomain: `youtube.com/@chessburgerTV`,
        notes: `Sponsorizzato da Chess.com Italiano e Lotus Chess. Ogni sera dalle 21:30 su Twitch per i recap dei grandi tornei e della Nazionale Italiana.`
      },
      {
        id: `alessia`,
        name: `WFM Alessia Santeramo`,
        titleBadge: `WFM · Coach & Creator`,
        handle: `@Alessia_Santeramo`,
        region: `it`,
        platform: `youtube`,
        secondaryPlatform: `twitch`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@Alessia_Santeramo`,
        ytDomain: `youtube.com/@Alessia_Santeramo`,
        notes: `266K iscritti su YouTube, co-autrice con il marito GM Noël Studer del programma Real Chess Training (1000–1500 Elo).`
      },
      {
        id: `gabriel`,
        name: `Scacchi con Gabriel`,
        titleBadge: `Teorico & Divulgatore`,
        handle: `@ScacchiconGabriel`,
        region: `it`,
        platform: `youtube`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@ScacchiconGabriel`,
        ytDomain: `youtube.com/@ScacchiconGabriel`,
        notes: `Specializzato in Difesa Slava, Giuoco Piano, partite immortali (Leonhardt–Nimzowitsch) e analisi di Lodici e Faustino Oro.`
      },
      {
        id: `cobra`,
        name: `Cobra Scacchi e Passione`,
        titleBadge: `Istruttore FSI & Agonista`,
        handle: `@cobrascacchi`,
        region: `it`,
        platform: `youtube`,
        secondaryPlatform: `twitch`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@cobrascacchi`,
        ytDomain: `youtube.com/@cobrascacchi`,
        notes: `Istruttore FSI, sfide con FM Marco Corvi, il_Nordico_yt e organizzatore di tornei community e Ibiza Chess Festival.`
      },
      {
        id: `gotham`,
        name: `IM Levy Rozman (GothamChess)`,
        titleBadge: `IM · Road to GM`,
        handle: `@GothamChess`,
        region: `intl`,
        platform: `youtube`,
        secondaryPlatform: `twitch`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@GothamChess`,
        ytDomain: `twitch.tv/gothamchess`,
        notes: `Il canale didattico più seguito al mondo su YouTube; copre giornalmente i tornei FIDE e i propri tornei classici Road to GM.`
      },
      {
        id: `botez`,
        name: `BotezLive (Alexandra & Andrea)`,
        titleBadge: `WFM · Streamer & DJ`,
        handle: `@BotezLive`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/botezlive`,
        ytDomain: `youtube.com/@BotezLive`,
        notes: `Due milioni di iscritti YouTube, sfide IRL, tornei in piazza e Botez Sisters Podcast.`
      },
      {
        id: `chessbrah`,
        name: `Chessbrah`,
        titleBadge: `Streamer di scacchi`,
        handle: `@chessbrah`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chessbrah`,
        ytDomain: `youtube.com/results?search_query=chessbrah`,
        notes: `Canale Twitch di scacchi.`
      },
      {
        id: `akanemsko`,
        name: `akaNemsko`,
        titleBadge: `WGM · Streamer`,
        handle: `@akanemsko`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/akanemsko`,
        ytDomain: `youtube.com/results?search_query=akanemsko`,
        notes: `Canale Twitch di akaNemsko.`
      },
      {
        id: `phoebewitte`,
        name: `phoebewitte`,
        titleBadge: `Canale Twitch`,
        handle: `@phoebewitte`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/phoebewitte`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `lilekoridze`,
        name: `lilekoridze`,
        titleBadge: `Canale Twitch`,
        handle: `@lilekoridze`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/lilekoridze`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `bikfoot`,
        name: `Bikfoot`,
        titleBadge: `Canale Twitch`,
        handle: `@Bikfoot`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/bikfoot`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `alansgambit`,
        name: `alansgambit`,
        titleBadge: `Canale Twitch`,
        handle: `@alansgambit`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/alansgambit`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `sophiedavischess`,
        name: `sophiedavischess`,
        titleBadge: `Canale Twitch`,
        handle: `@sophiedavischess`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/sophiedavischess`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `dinabelenkaya`,
        name: `DinaBelenkaya`,
        titleBadge: `Canale Twitch`,
        handle: `@DinaBelenkaya`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/dinabelenkaya`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `photochess`,
        name: `PhotoChess`,
        titleBadge: `Canale Twitch`,
        handle: `@PhotoChess`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/photochess`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `itsbenandkaren`,
        name: `itsBenAndKaren`,
        titleBadge: `Canale Twitch`,
        handle: `@itsBenAndKaren`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/itsbenandkaren`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in inglese.`
      },
      {
        id: `blitzstream`,
        name: `BlitzStream`,
        titleBadge: `Canale Twitch`,
        handle: `@BlitzStream`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/blitzstream`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in francese.`
      },
      {
        id: `niter`,
        name: `niter`,
        titleBadge: `Canale Twitch`,
        handle: `@niter`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/niter`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi, in diretta in polacco.`
      },
      {
        id: `chesssociety`,
        name: `ChessSociety`,
        titleBadge: `Canale Twitch`,
        handle: `@chesssociety`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chesssociety`,
        ytDomain: ``,
        notes: `Canale Twitch di scacchi.`
      },
      {
        id: `chesscomit`,
        name: `Chess.com Italia`,
        titleBadge: `Canale Twitch`,
        handle: `@chesscomit`,
        region: `it`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chesscomit`,
        ytDomain: ``,
        notes: `Canale Twitch di Chess.com in italiano.`
      },
      {
        id: `agadmator`,
        name: `agadmator`,
        titleBadge: `Canale YouTube`,
        handle: `@agadmator`,
        region: `intl`,
        platform: `youtube`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@agadmator`,
        ytDomain: ``,
        notes: `Canale YouTube di scacchi.`
      },
      {
        id: `mattoscacco`,
        name: `Mattoscacco`,
        titleBadge: `Canale YouTube`,
        handle: `@Themattoscacco`,
        region: `it`,
        platform: `youtube`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@Themattoscacco`,
        ytDomain: ``,
        notes: `Canale YouTube di scacchi.`
      },
      {
        id: `rosen`,
        name: `IM Eric Rosen`,
        titleBadge: `IM · Didattica e Stafford`,
        handle: `@imrosen`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/imrosen`,
        ytDomain: `youtube.com/@eric-rosen`,
        notes: `Maestro Internazionale americano, noto per uno stile calmo e per gli schemi di apertura insoliti.`
      },
      {
        id: `cramling`,
        name: `WFM Anna Cramling`,
        titleBadge: `WFM · Streamer`,
        handle: `@AnnaCramling`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: `youtube`,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/annacramling`,
        ytDomain: `youtube.com/@AnnaCramling`,
        notes: `Maestra FIDE femminile svedese, tra i canali di scacchi più seguiti al mondo.`
      },
      {
        id: `chesscom`,
        name: `Chess.com`,
        titleBadge: `Canale ufficiale`,
        handle: `@chess`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chess`,
        ytDomain: ``,
        notes: `Il canale principale di Chess.com su Twitch: tornei, eventi e commenti in diretta.`
      },
      {
        id: `chess24`,
        name: `chess24`,
        titleBadge: `Canale ufficiale`,
        handle: `@chess24`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/chess24`,
        ytDomain: ``,
        notes: `Dirette di tornei di alto livello, parte della famiglia Chess.com.`
      },
      {
        id: `fide`,
        name: `FIDE Chess`,
        titleBadge: `Federazione Internazionale`,
        handle: `@fide_chess`,
        region: `intl`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/fide_chess`,
        ytDomain: ``,
        notes: `Canale ufficiale della federazione mondiale: eventi e competizioni FIDE.`
      },
      {
        id: `federscacchi`,
        name: `Federazione Scacchistica Italiana`,
        titleBadge: `Federazione`,
        handle: `@federscacchi`,
        region: `it`,
        platform: `twitch`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `twitch.tv/federscacchi`,
        ytDomain: ``,
        notes: `Canale Twitch della federazione italiana: eventi e iniziative nazionali.`
      },
      {
        id: `reyenigma`,
        name: `Rey Enigma`,
        titleBadge: `Canale YouTube`,
        handle: `@ReyEnigma`,
        region: `intl`,
        platform: `youtube`,
        secondaryPlatform: ``,
        isLive: false,
        streamTitle: `Stato della diretta non ancora verificato`,
        scheduleOrViewers: `Controllo in corso…`,
        channelDomain: `youtube.com/@ReyEnigma`,
        ytDomain: ``,
        notes: `Canale spagnolo con grande seguito su YouTube, noto per le sfide e i contenuti divulgativi.`
      }
    ];

    // I tre appuntamenti settimanali di Chess.com (orari in ora italiana, dal regolamento ufficiale di Chess.com).
    // La data del prossimo e la scritta "in corso" si calcolano da sole (vedi weeklyStatus).
    const TOURNAMENTS_DATA = [
      {
        id: `tt-early`,
        liveLinks: [{label:`Twitch Chess.com Italia`,url:`https://www.twitch.tv/chesscomit`},{label:`YouTube (cerca Chess.com Italia)`,url:`https://www.youtube.com/results?search_query=chess.com+italia+live`}],
        name: `Titled Tuesday`,
        category: `titled`,
        weekly: { weekday: 2, hour: 17, minute: 0, durationMin: 120 },
        dateLabel: `Ogni martedì · 17:00`,
        format: `11 turni, sistema svizzero · Blitz 5+0`,
        liveWhere: `Diretta in italiano su Chess.com Italia (Twitch / YouTube)`,
        playWhere: `Chess.com (riservato ai giocatori titolati)`,
        liveDomain: `https://www.twitch.tv/chesscomit`,
        playDomain: `chess.com/events`,
        status: ``
      },
      {
        id: `tt-thursday`,
        liveLinks: [{label:`Chess.com Eventi`,url:`https://www.chess.com/events`},{label:`Chess.com TV`,url:`https://www.chess.com/tv`}],
        name: `3|0 Thursday`,
        category: `titled`,
        weekly: { weekday: 4, hour: 17, minute: 0, durationMin: 90 },
        dateLabel: `Ogni giovedì · 17:00 (altre due sessioni: 22:00 e 03:00)`,
        format: `11 turni, sistema svizzero · Blitz 3+0`,
        liveWhere: `Chess.com (pagina Eventi e Chess.com TV)`,
        playWhere: `Chess.com`,
        liveDomain: `https://www.chess.com/events`,
        playDomain: `chess.com/events`,
        status: ``
      },
      {
        id: `freestyle-friday`,
        liveLinks: [{label:`Chess.com Eventi`,url:`https://www.chess.com/events`},{label:`Chess.com TV`,url:`https://www.chess.com/tv`}],
        name: `Freestyle Friday`,
        category: `titled`,
        weekly: { weekday: 5, hour: 17, minute: 0, durationMin: 100 },
        dateLabel: `Ogni venerdì · 17:00`,
        format: `11 turni, sistema svizzero · Scacchi960 (Freestyle) 3+2 · pausa estiva da luglio a settembre`,
        liveWhere: `Chess.com e canale YouTube di Freestyle Chess`,
        playWhere: `Chess.com (riservato ai giocatori titolati)`,
        liveDomain: `https://www.chess.com/events`,
        playDomain: `chess.com/events`,
        status: ``
      }
    ];

    const CREATORS_DIRECTORY = [
      {
        name: `GM Luca Moroni`,
        handle: `@gm_moro`,
        region: `it`,
        focus: `tornei`,
        stats: `23.7K iscritti YT · 526 video`,
        bio: `Grande Maestro e 4 volte Campione Italiano Assoluto (2017, 2022, 2023, 2025). Dirette ad altissimo livello ogni martedì nel Titled Tuesday e tornei Freestyle.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@gm_moro` },
          { label: `Twitch`, domain: `twitch.tv/gm_moro` }
        ]
      },
      {
        name: `Alessia Santeramo`,
        handle: `@Alessia_Santeramo`,
        region: `it`,
        focus: `didattica`,
        stats: `266K iscritti YT · 1.1K video`,
        bio: `WFM pugliese, creatrice bilingue di spicco internazionale. Format "0–2000 Elo in 30 Days", partite IRL e corsi "Real Chess Training" con il GM Noël Studer.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@Alessia_Santeramo` },
          { label: `Instagram`, domain: `instagram.com/alessia_santeramo` }
        ]
      },
      {
        name: `Nicolò Chess`,
        handle: `@Scacchipertutti`,
        region: `it`,
        focus: `didattica`,
        stats: `7.42K iscritti YT · Speedrun`,
        bio: `Streaming Titled Tuesday, analisi live e la celebre serie didattica "Da 400 a 2500 — Speedrun Rapid", oltre al "Corso di Tattica: Il Metodo del Picchio".`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@Scacchipertutti` },
          { label: `Club Chess.com`, domain: `chess.com/club/chess-ibiza` }
        ]
      },
      {
        name: `Cobra Scacchi e Passione`,
        handle: `@cobrascacchi`,
        region: `it`,
        focus: `tornei`,
        stats: `30.9K iscritti YT · Istruttore FSI`,
        bio: `Istruttore FSI e giocatore agonista in corsa verso 2100. Collaborazioni con FM Marco Corvi (Attacco Grob, Gambetto Elefante), Ibiza Chess Festival e Circolo Capablanca.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@cobrascacchi` },
          { label: `Chess.com`, domain: `go.chess.com/cobrascacchi` }
        ]
      },
      {
        name: `Scacchi con Gabriel`,
        handle: `@ScacchiconGabriel`,
        region: `it`,
        focus: `didattica`,
        stats: `Lezioni Aperture & Immortali`,
        bio: `Approfondimenti chiari su Difesa Slava, Giuoco Piano, trappole contro il Sistema di Londra, partite classiche di Nimzowitsch e analisi di talenti come Lodici e Faustino Oro.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@ScacchiconGabriel` }
        ]
      },
      {
        name: `chessburger TV`,
        handle: `@chessburgerTV`,
        region: `it`,
        focus: `tornei`,
        stats: `Sponsor: Chess.com IT & Lotus`,
        bio: `Punto di riferimento serale (h. 21:30 Twitch) per i recap di Olimpiadi 2026, grandi tornei internazionali e partite della Nazionale Italiana.`,
        channels: [
          { label: `Twitch`, domain: `twitch.tv/chessburger_tv` },
          { label: `YouTube`, domain: `youtube.com/@chessburgerTV` }
        ]
      },
      {
        name: `Mattoscacco`,
        handle: `@Themattoscacco`,
        region: `it`,
        focus: `tornei`,
        stats: `154K iscritti YT`,
        bio: `Tra i creator italiani più seguiti per intrattenimento scacchistico, sfide rapide e divulgazione verso il grande pubblico.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@Themattoscacco` }
        ]
      },
      {
        name: `BotezLive`,
        handle: `@BotezLive`,
        region: `intl`,
        focus: `tornei`,
        stats: `2M iscritti YT · 1K video`,
        bio: `Alexandra e Andrea Botez: "two sisters who like chess and chaos", tra sfide a Union Square Park, festival europei (Stoccolma) e Botez Sisters Podcast.`,
        channels: [
          { label: `Twitch`, domain: `twitch.tv/botezlive` },
          { label: `YouTube`, domain: `youtube.com/@BotezLive` }
        ]
      },
      {
        name: `Hikaru Nakamura`,
        handle: `@GMHikaru`,
        region: `intl`,
        focus: `tornei`,
        stats: `Super GM · Twitch & YT`,
        bio: `Uno dei giocatori più forti della storia nel gioco veloce e il pioniere assoluto dello streaming scacchistico moderno.`,
        channels: [
          { label: `Twitch`, domain: `twitch.tv/gmhikaru` },
          { label: `YouTube`, domain: `youtube.com/@GMHikaru` }
        ]
      },
      {
        name: `GothamChess (Levy Rozman)`,
        handle: `@GothamChess`,
        region: `intl`,
        focus: `didattica`,
        stats: `IM · #1 Educatore YT`,
        bio: `Recap quotidiani dei tornei mondiali, serie "Guess the Elo" e percorso documentato verso il titolo di Grande Maestro.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@GothamChess` },
          { label: `Twitch`, domain: `twitch.tv/gothamchess` }
        ]
      },
      {
        name: `Rey Enigma`,
        handle: `@ReyEnigma`,
        region: `intl`,
        focus: `tornei`,
        stats: `2.17M iscritti YT`,
        bio: `Il misterioso giocatore mascherato protagonista di sfide pubbliche ad alta posta e collaborazioni internazionali anche con creator italiani.`,
        channels: [
          { label: `YouTube`, domain: `youtube.com/@ReyEnigma` }
        ]
      }
    ];

    // Gli articoli stanno nei file della cartella "articoli" (vedi articoli/LEGGIMI.txt).
    let ARTICLES_DATA = [];
    const ARTICLE_CATEGORIES = { aperture: `Aperture`, tattica: `Tattica`, storia: `Storia & IA` };

    const HISTORY_ERAS = [
      {
        year: `1770`,
        title: `Il Turco di Kempelen`,
        tag: `L'illusione meccanica`,
        detail: `Wolfgang von Kempelen costruisce a Vienna l'automa scacchistico più famoso della storia. Pur nascondendo al suo interno forti maestri umani (tra cui Allgaier e Mouret), dimostra al mondo che il gioco degli scacchi è il banco di prova simbolico dell'intelligenza artificiale.`
      },
      {
        year: `1950`,
        title: `L'Algoritmo di Shannon`,
        tag: `Teoria della ricerca`,
        detail: `Claude Shannon pubblica "Programming a Computer for Playing Chess", formalizzando la funzione di valutazione statica e la potatura dell'albero delle varianti (strategia Tipo A vs Tipo B), base matematica di tutti i motori moderni.`
      },
      {
        year: `1997`,
        title: `Deep Blue vs Kasparov`,
        tag: `Forza bruta VLSI`,
        detail: `A New York il supercomputer IBM Deep Blue batte il Campione del Mondo Garry Kasparov 3,5–2,5. L'analisi profonda con potatura alfa-beta supera per la prima volta in match regolamentare la mente umana.`
      },
      {
        year: `2017`,
        title: `Rivoluzione AlphaZero`,
        tag: `Deep Reinforcement Learning`,
        detail: `DeepMind addestra AlphaZero partendo dalle sole regole del gioco, senza libri d'apertura né partite umane. Battendo Stockfish 8, AlphaZero svela l'importanza dinamica dell'attività dei pezzi e dei sacrifici posizionali di pedone.`
      },
      {
        year: `2020–2026`,
        title: `Stockfish NNUE & Lc0`,
        tag: `Sintesi Ibrida`,
        detail: `Stockfish integra reti neurali efficientemente aggiornabili (NNUE) dentro una ricerca alfa-beta ultraveloce, raggiungendo oltre 3600 Elo stimati ed entrando quotidianamente nelle analisi live su Chessify, Lichess e Chess.com.`
      }
    ];


    let NEWS_LIVE = { loaded: false, items: [] };
    const NEWS_MAX = 10; // quante notizie mostrare (righe-link)

    // 3 Interactive Tactical Puzzles (64-square setup)
    // =========================================================================
    // STATE & PERSISTENCE (notebookAppApi symmetric getAppState / setAppState)
    // =========================================================================

    let appState = {
      savedTournaments: [],
      solvedPuzzles: [],
      cadence: `standard`,
      selectedEraIdx: 0
    };

    let activeStreamFilter = 'live';
    let liveState = 'loading';
    let activeTournamentFilter = `all`;
    let activeCreatorFilter = `all`;
    let activeArticleFilter = `all`;
    let activeNewsFilter = `all`;


    async function persistState() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
          await window.notebookAppApi.setAppState(appState);
        }
      } catch (err) {
        console.warn(`Persistenza non disponibile:`, err);
      }
      updateSavedCounter();
    }

    async function loadPersistedState() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
          const restored = await window.notebookAppApi.getAppState();
          if (restored && typeof restored === `object`) {
            if (Array.isArray(restored.savedTournaments)) appState.savedTournaments = restored.savedTournaments;
            if (Array.isArray(restored.solvedPuzzles)) appState.solvedPuzzles = restored.solvedPuzzles;
            if (typeof restored.selectedEraIdx === `number`) {
              appState.selectedEraIdx = restored.selectedEraIdx;
            }
          }
        }
      } catch (err) {
        console.warn(`Ripristino stato saltato:`, err);
      }
    }

    function updateSavedCounter() {
      const kpi = document.getElementById(`hero-saved-kpi`);
      if (kpi) {
        const total = appState.savedTournaments.length + appState.solvedPuzzles.length;
        kpi.textContent = `${total}`;
      }
    }

    // =========================================================================
    // NAVIGATION & MODAL HELPERS
    // =========================================================================

    function toggleMobileMenu() {
      const drawer = document.getElementById(`mobile-nav`);
      const btn = document.getElementById(`mobile-menu-toggle`);
      if (!drawer || !btn) return;
      const isOpen = drawer.classList.toggle(`open`);
      btn.setAttribute(`aria-expanded`, isOpen ? `true` : `false`);
    }

    function closeMobileMenu() {
      const drawer = document.getElementById(`mobile-nav`);
      const btn = document.getElementById(`mobile-menu-toggle`);
      if (drawer) drawer.classList.remove(`open`);
      if (btn) btn.setAttribute(`aria-expanded`, `false`);
    }

    function jumpToLiveFilter() {
      const liveSection = document.getElementById(`live-hub`);
      if (!liveSection) { window.location.href = `/dirette/`; return; }
      liveSection.scrollIntoView({ behavior: `smooth` });
      const liveChip = document.querySelector(`#live-hub .chip-btn:nth-child(2)`);
      if (liveChip) filterStreams(`live`, liveChip);
    }

    function openActionModal(kicker, title, description, address, extraNote) {
      const modal = document.getElementById(`action-modal`);
      const kEl = document.getElementById(`modal-kicker`);
      const tEl = document.getElementById(`modal-title`);
      const dEl = document.getElementById(`modal-description`);
      const aEl = document.getElementById(`modal-address`);
      const eEl = document.getElementById(`modal-extra-note`);
      if (!modal || !kEl || !tEl || !dEl || !aEl || !eEl) return;

      kEl.textContent = kicker;
      tEl.textContent = title;
      dEl.textContent = description;
      aEl.textContent = address;
      eEl.textContent = extraNote ? `Riferimento: ${extraNote}` : ``;
      modal.classList.add(`open`);
    }

    function closeActionModal() {
      const modal = document.getElementById(`action-modal`);
      if (modal) modal.classList.remove(`open`);
    }

    function handleBackdropClick(event) {
      const modal = document.getElementById(`action-modal`);
      if (modal && event.target === modal) closeActionModal();
    }

    function copyModalAddress() {
      const aEl = document.getElementById(`modal-address`);
      if (!aEl) return;
      copyText(aEl.textContent, `Indirizzo copiato negli appunti`);
    }

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
          showToast(`${successMsg}: ${text}`);
        }).catch(function() {
          showToast(`${text} (copiabile manualmente)`);
        });
      } else {
        showToast(`${text} (copiabile manualmente)`);
      }
    }

    let toastTimer = null;
    function showToast(msg) {
      const banner = document.getElementById(`toast-banner`);
      if (!banner) return;
      banner.textContent = msg;
      banner.classList.add(`show`);
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function() {
        banner.classList.remove(`show`);
      }, 3200);
    }

    function setActiveChip(btn) {
      if (!btn || !btn.parentElement) return;
      const siblings = btn.parentElement.querySelectorAll(`.chip-btn`);
      siblings.forEach(function(el) { el.classList.remove(`active`); });
      btn.classList.add(`active`);
    }

    // =========================================================================
    // 3. LIVE HUB RENDERING
    // =========================================================================

    function filterStreams(filterKey, btnEl) {
      activeStreamFilter = filterKey;
      if (btnEl) setActiveChip(btnEl);
      renderStreams();
    }

    function renderStreams() {
      const container = document.getElementById(`live-hub-grid`);
      if (!container) return;

      const filtered = STREAMS_DATA.filter(function(s) { return s.isLive; });

      const liveTotal = STREAMS_DATA.filter(function(s) { return s.isLive; }).length;
      const topLiveCount = document.getElementById(`topbar-live-count`);
      const heroLiveKpi = document.getElementById(`hero-live-kpi`);
      if (topLiveCount) topLiveCount.textContent = `${liveTotal} In Onda`;
      if (heroLiveKpi) heroLiveKpi.textContent = `${liveTotal} / ${STREAMS_DATA.length}`;

      if (!filtered.length) {
        const msg = liveState === 'loading' ? 'Controllo chi è in onda…' : (liveState === 'fail' ? 'Non riesco a controllare le dirette in questo momento.' : 'Nessuno è in onda in questo momento.' + (document.getElementById('creator-hub') ? ' I creator da seguire sono qui sotto.' : ' <a href="/dirette/">Vedi i creator da seguire</a>.'));
        container.innerHTML = '<div class="panel"><p class="deck-brass">' + msg + '</p></div>';
        return;
      }

      container.innerHTML = filtered.map(function(s) {
        const initials = s.name.replace(/GM |IM |WFM /g, ``).slice(0, 2).toUpperCase();
        const statusBadge = s.isLive
          ? `<span class="badge badge-live">🔴 IN ONDA</span>`
          : `<span class="badge badge-offline">⚪ OFFLINE</span>`;
        const shownPlatform = (s.isLive && s.livePlatform) ? s.livePlatform : s.platform;
        const primaryBtnLabel = shownPlatform === `twitch` ? `Guarda su Twitch` : `Guarda su YouTube`;
        const secondaryBtnLabel = s.platform === `twitch` ? `Canale YouTube` : `Canale Twitch`;

        return `
          <article class="stream-card ${s.isLive ? `is-live` : ``}">
            <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
              <div class="stream-top">
                <div class="creator-identity">
                  <div class="avatar-monogram" aria-hidden="true">${initials}</div>
                  <div>
                    <h3 class="stream-name">${s.name}</h3>
                    <span class="stream-handle">${s.handle} · ${s.titleBadge}</span>
                  </div>
                </div>
                ${statusBadge}
              </div>

              <p class="stream-title">${s.streamTitle}</p>
              <div class="stream-meta">
                <span>${s.scheduleOrViewers}</span>
              </div>
              <p class="spec-line" style="font-size: 0.85rem;">${s.notes}</p>
            </div>

            <div class="stream-actions">
              <button type="button" class="btn ${s.isLive ? `btn-primary` : `btn-secondary`} btn-sm"
                onclick="openStreamChannel('${s.id}', 'primary')">
                <i data-lucide="play" width="14" height="14"></i>
                ${primaryBtnLabel}
              </button>
              ${(s.ytDomain && s.ytDomain !== s.channelDomain) ? `<button type="button" class="btn btn-sky btn-sm"
                onclick="openStreamChannel('${s.id}', 'secondary')">
                ${secondaryBtnLabel}
              </button>` : ``}
            </div>
          </article>
        `;
      }).join(``);

      if (window.lucide) window.lucide.createIcons();
    }

    function openStreamChannel(streamId, which) {
      const s = STREAMS_DATA.find(function(item) { return item.id === streamId; });
      if (!s) return;
      let url = which === 'primary' ? s.channelDomain : s.ytDomain;
      if (which === 'primary' && s.isLive && s.liveUrl && /^https:\/\//.test(s.liveUrl)) url = s.liveUrl;
      if (url) {
        if (!url.startsWith('http')) url = 'https://' + url;
        window.open(url, '_blank');
      }
    }

    // =========================================================================
    // 4. TOURNAMENTS RENDERING & REMINDER PERSISTENCE
    // =========================================================================

    function filterTournaments(filterKey, btnEl) {
      activeTournamentFilter = filterKey;
      if (btnEl) setActiveChip(btnEl);
      renderTournaments();
    }

    function toggleTournamentReminder(tournamentId) {
      const idx = appState.savedTournaments.indexOf(tournamentId);
      if (idx === -1) {
        appState.savedTournaments.push(tournamentId);
        showToast(`Promemoria salvato per il torneo`);
      } else {
        appState.savedTournaments.splice(idx, 1);
        showToast(`Promemoria rimosso`);
      }
      persistState();
      renderTournaments();
    }

    // Ora attuale in Italia: giorno della settimana (0 = domenica) e minuti dalla mezzanotte.
    function romeClock(date) {
      const parts = {};
      new Intl.DateTimeFormat(`en-GB`, { timeZone: `Europe/Rome`, weekday: `short`, hour: `2-digit`, minute: `2-digit`, hourCycle: `h23` })
        .formatToParts(date).forEach(function(p) { parts[p.type] = p.value; });
      const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { weekday: days[parts.weekday], minutes: Number(parts.hour) * 60 + Number(parts.minute) };
    }

    // Per un torneo settimanale: "IN CORSO ORA", "Oggi alle 17:00" oppure "Prossimo: giovedì 19 novembre, 17:00".
    function weeklyStatus(w) {
      const now = new Date();
      const c = romeClock(now);
      const startMin = w.hour * 60 + w.minute;
      const hhmm = String(w.hour).padStart(2, `0`) + `:` + String(w.minute).padStart(2, `0`);
      if (c.weekday === w.weekday && c.minutes >= startMin && c.minutes < startMin + w.durationMin) return { text: `IN CORSO ORA`, live: true };
      if (c.weekday === w.weekday && c.minutes < startMin) return { text: `Oggi alle ` + hhmm, live: false };
      let days = (w.weekday - c.weekday + 7) % 7;
      if (days === 0) days = 7;
      const next = new Date(now.getTime() + days * 86400000);
      const label = next.toLocaleDateString(`it-IT`, { timeZone: `Europe/Rome`, weekday: `long`, day: `numeric`, month: `long` });
      return { text: `Prossimo: ` + label + `, ` + hhmm, live: false };
    }

    function renderTournaments() {
      const cardsGrid = document.getElementById(`tournament-cards-grid`);
      if (!cardsGrid) return;

      cardsGrid.innerHTML = TOURNAMENTS_DATA.map(function(t) {
        const isSaved = appState.savedTournaments.indexOf(t.id) !== -1;
        const st = t.weekly ? weeklyStatus(t.weekly) : { text: t.status, live: false };
        return `
          <article class="tournament-card">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: var(--space-sm); flex-wrap: wrap;">
              <span class="badge ${st.live ? `badge-live` : `badge-brass`}">${st.text}</span>
              <span class="coord-label">${t.dateLabel}</span>
            </div>
            <h3>${t.name}</h3>
            <p class="spec-line"><strong>Formula:</strong> ${t.format}</p>
            <p class="spec-line"><strong>Dove seguirlo in diretta:</strong> ${t.liveWhere}</p>
            <p class="spec-line"><strong>Dove si gioca:</strong> ${t.playWhere}</p>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-top: auto; padding-top: var(--space-sm); border-top: var(--hairline);">
              ${liveButtons(t)}
              <button type="button" class="btn ${isSaved ? `btn-sky` : `btn-secondary`} btn-sm" onclick="toggleTournamentReminder('${t.id}')" aria-pressed="${isSaved ? `true` : `false`}">
                <i data-lucide="${isSaved ? `bell-ring` : `bell`}" width="14" height="14"></i>
                ${isSaved ? `Salvato` : `Ricordami`}
              </button>
            </div>
          </article>
        `;
      }).join(``);

      if (window.lucide) window.lucide.createIcons();
    }

    function liveButtons(t, cls) {
      const links = t.liveLinks || [];
      if (!links.length) return `<button type="button" class="btn btn-primary btn-sm" onclick="openTournamentAction('${t.id}', 'live')">Guarda la Diretta</button>`;
      return links.map(function(l, i) {
        return `<button type="button" class="btn ${i === 0 ? `btn-primary` : `btn-secondary`} btn-sm" onclick="openTournamentLive('${t.id}', ${i})">${l.label}</button>`;
      }).join(` `);
    }
    function openTournamentLive(tId, i) {
      const t = TOURNAMENTS_DATA.find(function(x) { return x.id === tId; });
      if (!t || !t.liveLinks || !t.liveLinks[i]) return;
      window.open(t.liveLinks[i].url, '_blank', 'noopener');
    }

    function openTournamentAction(tId, mode) {
      const t = TOURNAMENTS_DATA.find(function(item) { return item.id === tId; });
      if (!t) return;
      let url = mode === 'live' ? t.liveDomain : t.playDomain;
      if (url) {
        if (!url.startsWith('http')) url = 'https://' + url;
        window.open(url, '_blank');
      }
    }

    // =========================================================================
    // 5. LEADERBOARDS & CHART.JS
    // =========================================================================

    function filterCreators(filterKey, btnEl) {
      activeCreatorFilter = filterKey;
      if (btnEl) setActiveChip(btnEl);
      renderCreators();
    }

    function renderCreators() {
      const container = document.getElementById(`creator-hub-grid`);
      const searchInput = document.getElementById(`creator-search`);
      if (!container) return;
      const query = searchInput ? searchInput.value.trim().toLowerCase() : ``;
      const filtered = CREATORS_DIRECTORY.filter(function(c) {
        const matchCat = activeCreatorFilter === `all` || c.region === activeCreatorFilter || c.focus === activeCreatorFilter;
        const haystack = `${c.name} ${c.handle} ${c.bio}`.toLowerCase();
        return matchCat && (!query || haystack.indexOf(query) !== -1);
      });
      if (!filtered.length) {
        container.innerHTML = `<tr><td colspan="3">Nessun creator corrisponde alla ricerca.</td></tr>`;
        return;
      }
      container.innerHTML = filtered.map(function(c) {
        const idx = CREATORS_DIRECTORY.indexOf(c);
        const short = c.bio.split(/\.\s+(?=[A-ZÈ"«])/)[0].replace(/\.$/, ``) + `.`;
        const btns = c.channels.map(function(ch, cIdx) {
          return `<button type="button" class="btn btn-secondary btn-sm" onclick="openCreatorProfileChannel(${idx}, ${cIdx}, '${c.name.replace(/'/g, ``)}')">${ch.label}</button>`;
        }).join(` `);
        return `<tr>
          <td><strong style="color: var(--on-surface); display:block;">${c.name}</strong><span class="coord-label">${c.region === `it` ? `Italia` : `Internazionale`} · ${c.handle}</span></td>
          <td style="font-size: 0.875rem;">${short}</td>
          <td><div style="display:flex; flex-wrap:wrap; gap: var(--space-xs);">${btns}</div></td>
        </tr>`;
      }).join(``);
    }

    function openCreatorProfileChannel(creatorIdx, channelIdx, creatorName) {
      const creator = CREATORS_DIRECTORY.find(function(item) {
        return item.name.replace(/'/g, '') === creatorName;
      }) || CREATORS_DIRECTORY[creatorIdx];
      if (!creator) return;
      const ch = creator.channels[channelIdx] || creator.channels[0];
      let url = ch ? ch.domain : '';
      if (url) {
        if (!url.startsWith('http')) url = 'https://' + url;
        window.open(url, '_blank');
      }
    }

    // =========================================================================
    // 7. BLOG, HISTORY TIMELINE & INTERACTIVE CHESSBOARD PUZZLES
    // =========================================================================

    function filterArticles(filterKey, btnEl) {
      activeArticleFilter = filterKey;
      if (btnEl) setActiveChip(btnEl);
      renderArticles();
    }

    function toggleArticleBody(articleId) {
      const body = document.getElementById(`body-${articleId}`);
      const btn = document.getElementById(`btn-${articleId}`);
      if (!body || !btn) return;
      const isOpen = body.classList.toggle(`open`);
      btn.textContent = isOpen ? `Chiudi l'articolo` : `Leggi l'articolo`;
    }

    // Corpo dell'articolo: paragrafi normali, più alcuni segni semplici
    // "## " titoletto · "- " elenco · "> " citazione · righe che iniziano con "|" tabella
    function articleBodyHtml(blocks) {
      const P = `margin: 0 0 var(--space-sm); color: var(--on-surface);`;
      let html = ``, list = [];
      const flush = function() { if (list.length) { html += `<ul class="art-list">` + list.join(``) + `</ul>`; list = []; } };
      blocks.forEach(function(b) {
        if (b.indexOf(`- `) === 0) {
          const t = b.slice(2), k = t.indexOf(`: `);
          list.push(`<li>` + (k > 0 && k < 80 ? `<strong>${escHtml(t.slice(0, k))}</strong>: ${escHtml(t.slice(k + 2))}` : escHtml(t)) + `</li>`);
          return;
        }
        flush();
        if (b.indexOf(`## `) === 0) html += `<h4 class="art-h">${escHtml(b.slice(3))}</h4>`;
        else if (b.indexOf(`> `) === 0) html += `<blockquote class="art-quote">${escHtml(b.slice(2))}</blockquote>`;
        else if (b.charAt(0) === `|`) {
          const rows = b.split(`\n`).map(function(r) { return r.replace(/^\||\|$/g, ``).split(`|`).map(function(c) { return escHtml(c.trim()); }); });
          html += `<div class="art-table"><table><thead><tr>` + rows[0].map(function(c) { return `<th>${c}</th>`; }).join(``) + `</tr></thead><tbody>` +
            rows.slice(1).map(function(r) { return `<tr>` + r.map(function(c) { return `<td>${c}</td>`; }).join(``) + `</tr>`; }).join(``) + `</tbody></table></div>`;
        }
        else html += `<p style="${P}">${escHtml(b)}</p>`;
      });
      flush();
      return html;
    }

    function renderArticles() {
      const container = document.getElementById(`articles-list`);
      if (!container) return;

      if (!ARTICLES_DATA.length) {
        container.innerHTML = `<p class="deck-brass">Nessun articolo disponibile al momento.</p>`;
        return;
      }
      const filtered = ARTICLES_DATA.filter(function(a) {
        return activeArticleFilter === `all` || a.category === activeArticleFilter;
      });

      container.innerHTML = filtered.map(function(a, i) {
        const defaultOpen = ``;
        const paragraphs = articleBodyHtml(a.body);
        return `
          <article class="article-card">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: var(--space-sm); flex-wrap: wrap;">
              <span class="badge badge-sky">${escHtml(a.badge)}</span>
              <span style="font-family: var(--font-label); font-size: 0.7rem; color: var(--on-surface-variant);">${escHtml(a.sourceCredit)}</span>
            </div>
            <h3><a href="/articoli/${encodeURIComponent(a.slug)}/" style="color: inherit;">${escHtml(a.title)}</a></h3>
            <p class="deck-brass" style="margin: 0;">${escHtml(a.summary)}</p>
            <div id="body-${a.id}" class="article-body ${defaultOpen}">
              ${paragraphs}
            </div>
            <div style="padding-top: var(--space-xs);">
              <button type="button" id="btn-${a.id}" class="btn btn-secondary btn-sm" onclick="toggleArticleBody('${a.id}')">
                Leggi l'articolo
              </button>
            </div>
          </article>
        `;
      }).join(``);
    }

    // Legge un file articolo: righe "chiave: valore" tra due righe di tre trattini, poi il testo.
    function parseArticle(file, text) {
      const m = text.replace(/\r\n/g, `\n`).match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      if (!m) return null;
      const meta = {};
      m[1].split(`\n`).forEach(function(line) {
        const k = line.indexOf(`:`);
        if (k > 0) meta[line.slice(0, k).trim()] = line.slice(k + 1).trim();
      });
      const body = m[2].split(/\n\s*\n/).map(function(t) { return t.trim(); }).filter(Boolean);
      if (!meta.titolo || !body.length) return null;
      return {
        id: `art-` + file.replace(/\.md$/, ``).replace(/[^a-z0-9]+/gi, `-`),
        slug: file.replace(/\.md$/, ``),
        category: (meta.categoria || `altro`).toLowerCase(),
        badge: meta.etichetta || ``,
        title: meta.titolo,
        summary: meta.riassunto || ``,
        sourceCredit: meta.fonte || ``,
        body: body
      };
    }

    async function loadArticles() {
      try {
        const res = await fetch(`/articoli/indice.json`, { cache: `no-cache` });
        if (!res.ok) throw new Error(`http ` + res.status);
        const files = await res.json();
        const loaded = await Promise.all(files.map(async function(f) {
          try {
            const r = await fetch(`/articoli/` + encodeURIComponent(f), { cache: `no-cache` });
            if (!r.ok) return null;
            return parseArticle(f, await r.text());
          } catch (e) { return null; }
        }));
        ARTICLES_DATA = loaded.filter(Boolean);
      } catch (e) {
        ARTICLES_DATA = [];
      }
      // i pulsanti dei filtri si creano dalle categorie che esistono davvero
      const chips = document.querySelector(`#didattica .filter-group`);
      if (chips) {
        const cats = [];
        ARTICLES_DATA.forEach(function(a) { if (cats.indexOf(a.category) === -1) cats.push(a.category); });
        chips.innerHTML = `<button type="button" class="chip-btn active" onclick="filterArticles('all', this)">Tutti</button>` +
          cats.map(function(c) {
            const label = ARTICLE_CATEGORIES[c] || (c.charAt(0).toUpperCase() + c.slice(1));
            return `<button type="button" class="chip-btn" onclick="filterArticles('` + escHtml(c) + `', this)">` + escHtml(label) + `</button>`;
          }).join(``);
      }
      activeArticleFilter = `all`;
      renderArticles();
    }


    // =========================================================================
    // QUIZ: elenco in contenuti/quiz-elenco.json, risposte mescolate a ogni partita
    // =========================================================================
    var QUIZ = { data: null, order: [], i: 0, score: 0, answered: false };

    function quizShuffle(a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function quizStart() {
      QUIZ.order = quizShuffle(QUIZ.data.domande.map(function(_, k) { return k; }));
      QUIZ.i = 0; QUIZ.score = 0; QUIZ.answered = false;
      quizRender();
    }

    function quizRender() {
      var box = document.getElementById(`quiz-box`);
      if (!box || !QUIZ.data) return;
      var n = QUIZ.order.length;
      if (QUIZ.i >= n) {
        var fasce = QUIZ.data.fasce, f = fasce[0];
        fasce.forEach(function(x) { if (QUIZ.score >= x.da) f = x; });
        box.innerHTML = `<div class="quiz-result"><span class="quiz-progress">Risultato</span>` +
          `<h4>${QUIZ.score} su ${n} · ${escHtml(f.titolo)}</h4>` +
          `<p class="deck-brass" style="margin:0 0 var(--space-md);">${escHtml(f.testo)}</p>` +
          `<button type="button" class="btn btn-secondary btn-sm" onclick="quizStart()">Rigioca</button></div>`;
        return;
      }
      var d = QUIZ.data.domande[QUIZ.order[QUIZ.i]];
      var opts = quizShuffle(d.risposte.map(function(t, k) { return { t: t, k: k }; }));
      QUIZ.opts = opts; QUIZ.answered = false;
      box.innerHTML = `<span class="quiz-progress">Domanda ${QUIZ.i + 1} di ${n}</span>` +
        `<p class="quiz-q">${escHtml(d.domanda)}</p><div class="quiz-opts">` +
        opts.map(function(o, idx) {
          return `<button type="button" class="btn btn-secondary quiz-opt" data-idx="${idx}" onclick="quizAnswer(${idx})">${escHtml(o.t)}</button>`;
        }).join(``) + `</div><div id="quiz-next" style="margin-top:var(--space-md);"></div>`;
    }

    function quizAnswer(idx) {
      if (QUIZ.answered) return;
      QUIZ.answered = true;
      var d = QUIZ.data.domande[QUIZ.order[QUIZ.i]];
      var good = QUIZ.opts[idx].k === d.corretta;
      if (good) QUIZ.score++;
      document.querySelectorAll(`#quiz-box .quiz-opt`).forEach(function(b, k) {
        b.disabled = true;
        if (QUIZ.opts[k].k === d.corretta) b.classList.add(`ok`);
        else if (k === idx) b.classList.add(`ko`);
      });
      var last = QUIZ.i + 1 >= QUIZ.order.length;
      document.getElementById(`quiz-next`).innerHTML =
        `<span class="deck-brass" style="margin-right:var(--space-md);">${good ? `Giusto!` : `Risposta sbagliata.`}</span>` +
        `<button type="button" class="btn btn-primary btn-sm" onclick="QUIZ.i++; quizRender();">${last ? `Vedi il risultato` : `Avanti`}</button>`;
    }

    // Elenco dei quiz in contenuti/quiz-elenco.json, dal più nuovo al più vecchio:
    // il sito apre l'ultimo, gli altri si scelgono dal menu «Quiz precedenti».
    var QUIZ_MESI = [`gennaio`,`febbraio`,`marzo`,`aprile`,`maggio`,`giugno`,`luglio`,`agosto`,`settembre`,`ottobre`,`novembre`,`dicembre`];
    function quizDate(iso) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ``);
      return m ? Number(m[3]) + ` ` + QUIZ_MESI[Number(m[2]) - 1] : ``;
    }

    async function quizChoose(file) {
      var box = document.getElementById(`quiz-box`);
      try {
        var res = await fetch(`/` + String(file).replace(/^\//, ``), { cache: `no-cache` });
        if (!res.ok) throw new Error(`http ` + res.status);
        QUIZ.data = await res.json();
        var t = document.getElementById(`quiz-title`);
        if (t) t.textContent = QUIZ.data.titolo || `Quiz`;
        box.innerHTML = `<p class="deck-brass" style="margin:0 0 var(--space-md);">${escHtml(QUIZ.data.introduzione)}</p>` +
          `<button type="button" class="btn btn-primary btn-sm" onclick="quizStart()">Inizia il quiz</button>`;
      } catch (e) {
        if (box) box.innerHTML = `<p class="deck-brass">Il quiz non è disponibile al momento.</p>`;
      }
    }

    async function loadQuiz() {
      var list = [{ file: `contenuti/quiz.json` }];
      try {
        var res = await fetch(`/contenuti/quiz-elenco.json`, { cache: `no-cache` });
        if (res.ok) { var l = await res.json(); if (Array.isArray(l) && l.length) list = l; }
      } catch (e) {}
      var sel = document.getElementById(`quiz-scelta`), pick = document.getElementById(`quiz-pick`);
      if (sel && pick && list.length > 1) {
        sel.innerHTML = list.map(function(q, k) {
          var d = quizDate(q.data);
          return `<option value="${escHtml(q.file)}">${escHtml((d ? d + ` · ` : ``) + (q.titolo || `Quiz`) + (k === 0 ? ` (ultimo)` : ``))}</option>`;
        }).join(``);
        pick.hidden = false;
      }
      quizChoose(list[0].file);
    }

    function selectHistoryEra(idx) {
      appState.selectedEraIdx = idx;
      persistState();
      renderHistoryTimeline();
    }

    function renderHistoryTimeline() {
      const timelineEl = document.getElementById(`history-timeline`);
      const detailEl = document.getElementById(`history-detail-box`);
      if (!timelineEl || !detailEl) return;

      const activeIdx = Math.max(0, Math.min(HISTORY_ERAS.length - 1, appState.selectedEraIdx));

      timelineEl.innerHTML = HISTORY_ERAS.map(function(era, idx) {
        return `
          <button type="button" class="era-step ${idx === activeIdx ? `active` : ``}" onclick="selectHistoryEra(${idx})">
            <span class="coord-label" style="color: var(--primary);">${era.year}</span>
            <strong style="font-family: var(--font-headline); font-size: 1.15rem; font-weight: 500;">${era.title}</strong>
            <span style="font-size: 0.8rem; color: var(--on-surface-variant);">${era.tag}</span>
          </button>
        `;
      }).join(``);

      const activeEra = HISTORY_ERAS[activeIdx];
      detailEl.innerHTML = `
        <span class="coord-label">${activeEra.year} · ${activeEra.tag}</span>
        <h4 style="font-family: var(--font-headline); font-size: 1.35rem; font-weight: 500; margin: var(--space-xs) 0;">${activeEra.title}</h4>
        <p style="margin: 0; color: var(--on-surface-variant); max-width: 72ch;">${activeEra.detail}</p>
      `;
    }

    // Interactive 64-square Chessboard
    // =========================================================================
    // 9. BREAKING NEWS RENDERING (Bottom before Footer)
    // =========================================================================

    function filterNews(filterKey, btnEl) {
      activeNewsFilter = filterKey;
      if (btnEl) setActiveChip(btnEl);
      renderNews();
    }

    function toggleNewsDetail(newsId) {
      const el = document.getElementById(`news-detail-${newsId}`);
      const btn = document.getElementById(`news-btn-${newsId}`);
      if (!el || !btn) return;
      const open = el.classList.toggle(`open`);
      btn.textContent = open ? `Riduci articolo` : `Leggi report completo`;
    }

    function escHtml(t) {
      return String(t == null ? `` : t).replace(/[&<>"']/g, function(c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function renderNews() {
      const container = document.getElementById(`news-grid`);
      if (!container) return;

      if (!NEWS_LIVE.loaded) {
        container.innerHTML = `<p class="deck-brass">Caricamento delle notizie…</p>`;
        return;
      }
      const filtered = NEWS_LIVE.items.filter(function(n) {
        return activeNewsFilter === `all` || n.category === activeNewsFilter;
      });
      if (!filtered.length) {
        container.innerHTML = `<p class="deck-brass">Nessuna notizia disponibile al momento. Riprova tra qualche minuto.</p>`;
        return;
      }

      container.innerHTML = `<ul class="news-list">` + filtered.slice(0, Number(container.dataset.max) || NEWS_MAX).map(function(n) {
        const catLabel = n.category === `it` ? `Italia` : `Internazionale`;
        const when = n.date ? new Date(n.date).toLocaleDateString(`it-IT`, { day: `numeric`, month: `short` }) : ``;
        const safeLink = /^https:\/\//.test(n.link || ``) ? escHtml(n.link) : ``;
        const meta = escHtml(n.source) + ` · ` + catLabel + (when ? ` · ` + escHtml(when) : ``);
        const title = safeLink
          ? `<a href="${safeLink}" target="_blank" rel="noopener noreferrer">${escHtml(n.title)}</a>`
          : escHtml(n.title);
        return `<li class="news-row"><span class="news-meta">${meta}</span><span class="news-title">${title}</span></li>`;
      }).join(``) + `</ul>`;
    }

var RANKINGS = null;
    var rankCadence = 'standard';
    function setRankCadence(c, btn) { rankCadence = c; if (btn) setActiveChip(btn); renderRankings(); }
    async function loadRankings() {
      try {
        var res = await fetch('/api/rankings');
        if (!res.ok) throw new Error('http ' + res.status);
        RANKINGS = await res.json();
      } catch (e) { RANKINGS = { error: true }; }
      renderRankings();
    }
    function renderRankings() {
      var labelsCc = { standard: 'Daily, per corrispondenza', rapid: 'Rapid', blitz: 'Blitz' };
      var labelsLi = { standard: 'Classical', rapid: 'Rapid', blitz: 'Blitz' };
      var labelsFide = { standard: 'Standard', rapid: 'Rapid', blitz: 'Blitz' };
      function fill(bodyId, list, fallbackHref) {
        var body = document.getElementById(bodyId);
        if (!body) return;
        if (!list || !list.length) {
          body.innerHTML = '<tr><td colspan="4">Dati non disponibili al momento. <a href="' + fallbackHref + '" target="_blank" rel="noopener noreferrer">Apri la classifica ufficiale</a>.</td></tr>';
          return;
        }
        body.innerHTML = list.slice(0, 10).map(function (r, i) {
          return '<tr><td>' + (i + 1) + '</td><td>' + escHtml(r.name) + '</td><td>' + escHtml(r.fed || '') + '</td><td class="num-col">' + escHtml(r.rating) + '</td></tr>';
        }).join('');
      }
      var d = RANKINGS && !RANKINGS.error ? RANKINGS : {};
      document.getElementById('fide-cadence-label').textContent = labelsFide[rankCadence];
      document.getElementById('cc-cadence-label').textContent = labelsCc[rankCadence];
      document.getElementById('li-cadence-label').textContent = labelsLi[rankCadence];
      fill('fide-top10-body', d.fide && d.fide[rankCadence], 'https://ratings.fide.com/');
  document.getElementById('ita-cadence-label').textContent = labelsFide[rankCadence];
  fill('ita-top10-body', d.fide && d.fide.ita && d.fide.ita[rankCadence], 'https://ratings.fide.com/rankings.phtml');
      fill('cc-top10-body', d.chesscom && d.chesscom[rankCadence], 'https://www.chess.com/leaderboard');
      fill('li-top10-body', d.lichess && d.lichess[rankCadence], 'https://lichess.org/player');
      var note = document.getElementById('rank-note');
      if (note) {
        var parts = [];
        if (d.fide && d.fide.month) parts.push('Lista FIDE di ' + String(d.fide.month).replace(/January|February|March|April|May|June|July|August|September|October|November|December/, function(m){ return {January:'gennaio',February:'febbraio',March:'marzo',April:'aprile',May:'maggio',June:'giugno',July:'luglio',August:'agosto',September:'settembre',October:'ottobre',November:'novembre',December:'dicembre'}[m]; }) + ' (aggiornata dalla FIDE una volta al mese)');
        if (d.fide && Array.isArray(d.fide.sources) && d.fide.sources.length) parts.push('dati FIDE da ' + d.fide.sources.join(' e '));
        else if (d.fide && d.fide.month) parts.push('dati FIDE da fideratings.com');
        if (d.updatedAt) parts.push('classifiche online lette il ' + new Date(d.updatedAt).toLocaleString('it-IT', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }));
        note.textContent = parts.join(' · ');
      }
    }

    // =========================================================================
    // INIT
    // =========================================================================

    async function initPortal() {
      await loadPersistedState();
      const tl = document.getElementById(`today-label`);
      if (tl) tl.textContent = new Date().toLocaleDateString(`it-IT`, { day: `numeric`, month: `long`, year: `numeric` });

      // Ogni pagina contiene solo alcuni blocchi: si avvia ciascun modulo solo se il suo blocco c'è.
      const run = function(id, fn) {
        if (!document.getElementById(id)) return;
        try { const r = fn(); if (r && r.catch) r.catch(function(err) { console.warn(err); }); }
        catch (err) { console.warn(err); }
      };
      run(`live-hub-grid`, renderStreams);
      run(`tournament-cards-grid`, renderTournaments);
      run(`rank-note`, loadRankings);
      run(`creator-hub-grid`, renderCreators);
      run(`quiz-box`, loadQuiz);
      run(`history-timeline`, renderHistoryTimeline);
      if (window.initGameViewer) window.initGameViewer();
      run(`news-grid`, renderNews);
      updateSavedCounter();

      if (window.lucide) window.lucide.createIcons();
    }

    document.addEventListener(`DOMContentLoaded`, initPortal);
