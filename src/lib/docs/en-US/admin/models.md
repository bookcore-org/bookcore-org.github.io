# Models

The files and models plugins need, such as the model that describes pictures or finds comic panels, and the model servers they can use instead.

Nothing is downloaded until you choose to. A plugin either downloads its own files to this server, or uses a model on a model server you connect, such as Ollama or LM Studio. The page is called Models and Downloads.

![Models and Downloads: “Graphics acceleration: Apple M4 Max, 128.0 GB”, marked 1; Model Servers, with “No model server is connected.” and Connect a Model Server…, marked 2; and the plugin Picture Descriptions, Heavy, with Download to This Server and Use a Model Server, marked 3. Text Recognition, Light, follows, with its three files to download.](models "Models and Downloads")

## Graphics Acceleration

Whether this server has a graphics card or other acceleration BookCore can use, and how much memory. Without one, the server uses its processor: small models are fine, and large ones will be very slow. Under Docker, a graphics card is seen only when it’s passed to the container. Heavy models can use a model server instead **(1)**.

## Model Servers

**(2)**: if you run Ollama, LM Studio or another model server, connect it here, and plugins can use its models instead of downloading their own. A server on another computer with a graphics card can run them far faster.

**Connect a Model Server…** asks for its name, its address and, where it needs one, a key. **Only on This Machine or Home Network** keeps it from being used anywhere else. An address beyond your home network must use https, and you confirm that pages of your titles are sent there. Plain http is not encrypted: anyone on your network can read what is sent.

Each server shows whether it’s connected, its kind (such as Ollama and its version), how many models it has and how many read pictures. **Test Connection** checks it; if some models aren’t known to read pictures or not, it offers to send each one a tiny test picture to find out. A paid service may charge for this. **Edit…** changes it, and disconnecting it sends the plugins that use it back to their own downloads.

## Plugins

Each plugin that needs files or models is listed **(3)**, such as Picture Descriptions, Text Recognition, Scanned Pages, Reading Lettering and Comic Panels, marked **Heavy** (it needs graphics acceleration) or **Light** (fine on a processor). **How … Gets Its Model**:

- **Download to This Server**: its files, each with its size, license and the host it comes from. **Download…** asks first, listing the files; approving lets BookCore download each one, and a new or changed file asks again. Each host sees this server’s internet address, and nothing else. A file from a host BookCore’s own plugins don’t use is marked **Unlisted host**, and asks you to confirm you trust both the plugin and the host. BookCore checks each file is exactly the one the plugin declared and that it can’t run code. **Remove Download…** removes the files.
- **Use a Model Server**: choose the **Server** and the **Model**. The recommended model is named; on Ollama, **Download on Ollama…** has the server download it, after showing its license. A model of a different build from the one the plugin was checked with is used once you say so. **Allow Thinking** lets the model think before it answers: answers may be better, but far slower.

Warnings say when a model needs more memory than the server has, or would run on a processor and so be slow. Once in use, a plugin shows how long each piece of work has taken lately.

A file a plugin asks for that could change, as the “latest” version, is listed under **Not Offered** until the plugin names a fixed version.

## Describe Ahead of Time

For the plugin that describes pictures, **Describe Ahead of Time** chooses libraries whose titles’ pictures are described when no one is waiting for a description, so they’re ready before anyone opens them. Titles someone has opened come first. It shows how many titles are described so far. Titles are described once a picture model is ready.

Choices made here are listed under [Changes](/docs/admin/changes), but aren’t undone there.
