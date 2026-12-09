
(function(root) {
    "use strict";

    const model = {"model_version": "NetGuard-LR-v1.0", "algorithm": "Logistic Regression", "architecture": "Hybrid", "dataset_version": "synthetic-v1", "sklearn_version": "1.6.1", "features": ["latency_ms", "packet_loss_fraction", "throughput_mbps", "jitter_ms"], "classes": ["Lemot", "Normal", "Tidak stabil"], "mean": [78.4566512345679, 0.04223765432098765, 36.70791666666667, 14.657685185185185], "scale": [37.82895507855263, 0.041933504850723974, 16.677817310981904, 11.903942801002263], "coefficients": [[1.0291537893584528, -0.01959520556682551, -1.4682145783279248, -0.14831710042704435], [-2.372014091259567, -1.5340309072174334, 1.404559034940826, -3.445411612681382], [1.3428603019011132, 1.553626112784257, 0.06365554338710015, 3.5937287131084257]], "intercept": [1.5302839705706293, -2.7457036679978626, 1.2154196974272309]};

    function predict(row) {

        if (row.connection_status === "Offline") {
            return "Down";
        }

        if (row.connection_status !== "Online") {
            return "Belum dianalisis";
        }

        const values = model.features.map(
            feature => row[feature]
        );

        if (values.some(v =>
            typeof v !== "number" ||
            !Number.isFinite(v) ||
            v < 0
        )) {
            return "Belum dianalisis";
        }

        if (row.packet_loss_fraction > 1) {
            return "Belum dianalisis";
        }

        // StandardScaler
        const scaled = values.map(
            (v, i) =>
                (v - model.mean[i]) / model.scale[i]
        );

        // Logistic Regression
        const scores = model.coefficients.map(
            (weights, k) =>
                weights.reduce(
                    (sum, w, i) =>
                        sum + w * scaled[i],
                    model.intercept[k]
                )
        );

        const best = scores.indexOf(
            Math.max(...scores)
        );

        return model.classes[best];
    }

    const api = {
        predict,
        modelVersion: model.model_version
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    } else {
        root.NetGuardAI = api;
    }

})(globalThis);
