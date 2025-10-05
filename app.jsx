const { useState, useEffect } = React;

// Markdown di default (copre tutte le richieste)
const defaultMarkdown = `# Titolo H1\n\n## Sottotitolo H2\n\nQuesto è un [link](https://www.freecodecamp.org).\n\nTesto con **grassetto** e un po' di \`codice inline\`.\n\nBlocco di codice:\n\n\u0060\u0060\u0060js\nfunction greet(name) {\n  console.log(\"Ciao, \" + name + \"!\");\n}\n\nconst list = [1,2,3];\nlist.forEach(n => greet(\`Utente \${1 + n}\`));\n\u0060\u0060\u0060\n\n- Elemento di lista 1\n- Elemento di lista 2\n- Elemento di lista 3\n\n> Questo è un blockquote.\n\nImmagine di esempio:\n\n![Logo FCC](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)\n\nRiga 1\nRiga 2 (controllo delle interruzioni di linea).`;

function App() {
  const [text, setText] = useState(defaultMarkdown);

  // Configurazione Marked (interpreta le interruzioni di linea come <br>)
  useEffect(() => {
    if (window.marked) {
      marked.setOptions({
        gfm: true,
        breaks: true,
      });
    }
  }, []);

  const handleChange = (e) => setText(e.target.value);

  const renderMarkdown = () => {
    try {
      return { __html: marked.parse(text) };
    } catch (e) {
      return { __html: '<p style="color:#f99">Errore di parsing markdown.</p>' };
    }
  };

  return (
    <div className="container-app">
      <div className="header">
        <h1>Markdown Previewer</h1>
        <span className="text-secondary">React 17 + Marked</span>
      </div>

      <div className="panels">
        <section className="panel">
          <div className="panel-title">Editor</div>
          <textarea id="editor" value={text} onChange={handleChange} />
        </section>

        <section className="panel">
          <div className="panel-title">Preview</div>
          <div id="preview" dangerouslySetInnerHTML={renderMarkdown()} />
        </section>
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
