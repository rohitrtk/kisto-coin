package dev.rohitkisto.kistocoin.util;

public class UnitUtil {
    
    // 1 KISTO = 100 000 TERRYs
    public static final int CONVERSION_RATIO = 100_000;
    
    /**
     * Converts TERRYs to KISTOs
     */
    public static long tToK(long terrys) {
        return terrys / CONVERSION_RATIO;
    }

    /**
     * Converts KISTOs to TERRYs
     * @return
     */
    public static long kToT(long kistos) {
        return kistos * CONVERSION_RATIO;
    }
}
