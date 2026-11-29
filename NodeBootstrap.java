import java.io.*;
import java.net.URI;
import java.nio.file.*;
import java.util.zip.*;

public class NodeBootstrap {
  public static void main(String[] args) throws Exception {
    String url = "https://nodejs.org/dist/v20.18.1/node-v20.18.1-win-x64.zip";
    Path destDir = Paths.get("d:/code_First/travel-planner/node-runtime");
    Path zipPath = destDir.resolve("node.zip");
    Files.createDirectories(destDir);

    System.out.println("[1/2] Downloading Node.js v20.18.1 ...");
    try (InputStream in = URI.create(url).toURL().openStream();
         OutputStream out = Files.newOutputStream(zipPath)) {
      in.transferTo(out);
    }
    System.out.println("Downloaded " + Files.size(zipPath) + " bytes");

    System.out.println("[2/2] Extracting ...");
    try (ZipInputStream zis = new ZipInputStream(Files.newInputStream(zipPath))) {
      ZipEntry entry;
      while ((entry = zis.getNextEntry()) != null) {
        String name = entry.getName();
        int slash = name.indexOf('/');
        String rel = (slash >= 0) ? name.substring(slash + 1) : "";
        if (rel.isEmpty()) { zis.closeEntry(); continue; }
        Path outPath = destDir.resolve(rel).normalize();
        if (!outPath.startsWith(destDir)) { zis.closeEntry(); continue; }
        if (entry.isDirectory()) {
          Files.createDirectories(outPath);
        } else {
          if (outPath.getParent() != null) Files.createDirectories(outPath.getParent());
          Files.copy(zis, outPath, StandardCopyOption.REPLACE_EXISTING);
        }
        zis.closeEntry();
      }
    }
    Files.deleteIfExists(zipPath);
    Path node = destDir.resolve("node.exe");
    System.out.println("DONE -> " + node + " exists=" + Files.exists(node));
  }
}
