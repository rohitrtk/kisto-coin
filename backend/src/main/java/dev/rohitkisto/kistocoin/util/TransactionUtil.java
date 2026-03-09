package dev.rohitkisto.kistocoin.util;

import org.bouncycastle.asn1.sec.SECNamedCurves;
import org.bouncycastle.asn1.x9.X9ECParameters;
import org.bouncycastle.util.encoders.Hex;

import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;

import org.bouncycastle.jce.spec.ECParameterSpec;
import org.bouncycastle.jce.spec.ECPublicKeySpec;
import org.bouncycastle.math.ec.ECPoint;

public class TransactionUtil {
    public static boolean verify(String publicKeyStr, String signature, String message) {
        try {
            byte[] publicKeyBytes = Hex.decode(publicKeyStr);
            X9ECParameters params = SECNamedCurves.getByName("secp256k1");
            ECParameterSpec ecSpec = new ECParameterSpec(
                params.getCurve(),
                params.getG(),
                params.getN(),
                params.getH(),
                params.getSeed()
            );
            ECPoint point = params.getCurve().decodePoint(publicKeyBytes);
            ECPublicKeySpec publicSpec = new ECPublicKeySpec(point, ecSpec);
            KeyFactory keyFactory = KeyFactory.getInstance("ECDSA", "BC");

            PublicKey publicKey = keyFactory.generatePublic(publicSpec);
            Signature verifier = Signature.getInstance("SHA256withECDSA", "BC");
            verifier.initVerify(publicKey);
            verifier.update(message.getBytes(StandardCharsets.UTF_8));
            byte[] signatureBytes = Hex.decode(signature);

            return verifier.verify(signatureBytes);
        } catch(Exception e) {
            throw new RuntimeException(e);
        }
    }
}
