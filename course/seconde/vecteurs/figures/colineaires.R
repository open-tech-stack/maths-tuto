# Vecteurs colinéaires à u : k·u pour plusieurs valeurs de k
# Sortie : SVG (web) + PDF vectoriel (impression)
args <- commandArgs(trailingOnly = TRUE)
out  <- args[1]                                   # chemin sans extension

draw <- function() {
  par(mar = c(2.2, 2.2, 0.5, 0.5), family = "serif", bty = "n")
  u  <- c(2, 1)
  ks <- c(-2, -1, -0.5, 0.5, 1, 2)
  cols <- c("#B91C1C", "#B91C1C", "#B91C1C", "#15803D", "#1D4ED8", "#15803D")
  plot(NA, xlim = c(-4.6, 4.6), ylim = c(-2.5, 2.5), asp = 1,
       xlab = "", ylab = "", axes = FALSE)
  abline(h = seq(-2, 2, 1), v = seq(-4, 4, 1), col = "#00000014", lwd = 0.7)
  arrows(-4.4, 0, 4.4, 0, length = 0.1, col = "grey35", lwd = 1)
  arrows(0, -2.4, 0, 2.4, length = 0.1, col = "grey35", lwd = 1)
  # droite support (direction de u)
  segments(-4.4, -2.2, 4.4, 2.2, lty = 2, col = "grey55", lwd = 1)
  n <- c(-1, 2) / sqrt(5)                      # normale à la direction de u
  labs <- c("2u", "u", "\u00bdu", "\u2212\u00bdu", "\u2212u", "\u22122u")
  ord  <- order(-abs(ks))                      # on dessine du plus long au plus court
  names(labs) <- c("2", "1", "0.5", "-0.5", "-1", "-2")
  for (i in ord) {
    v <- ks[i] * u
    arrows(0, 0, v[1], v[2], length = 0.12, lwd = ifelse(ks[i] == 1, 3.2, 2.2),
           col = cols[i])
    s <- ifelse(ks[i] > 0, 1, -1)
    tip <- v + s * 0.42 * n
    text(tip[1], tip[2], labs[as.character(ks[i])], cex = 1.2, font = 3, col = cols[i])
  }
  points(0, 0, pch = 19, cex = 0.9)
  text(-0.25, 0.28, "O", cex = 1.05)
}

svg(paste0(out, ".svg"), width = 6.2, height = 3.6); draw(); invisible(dev.off())
cairo_pdf(paste0(out, ".pdf"), width = 6.2, height = 3.6); draw(); invisible(dev.off())
