"""Recalculate Q11 metrics from two CSVs; does not prove independent model execution."""
from pathlib import Path
import pandas as pd
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, classification_report
p=Path(__file__).resolve().parent
a=pd.read_csv(p/'test_labels.csv'); b=pd.read_csv(p/'predictions.csv')
assert a.id.is_unique and b.id.is_unique and set(a.id)==set(b.id)
z=a.merge(b,on='id',validate='one_to_one')
classes=['Normal','Lemot','Tidak stabil','Down']
assert len(z)==288 and z.actual_label.isin(classes).all() and z.predicted_label.isin(classes).all()
assert z.model_version.eq('NetGuard-LR-v1.0').all()
cm=confusion_matrix(z.actual_label,z.predicted_label,labels=classes)
expected=pd.read_csv(p/'confusion_matrix.csv',index_col=0).loc[classes,classes].to_numpy()
assert (cm==expected).all()
print(cm)
print(f"Accuracy: {accuracy_score(z.actual_label,z.predicted_label):.2%}")
print(f"Macro F1: {f1_score(z.actual_label,z.predicted_label,labels=classes,average='macro'):.2%}")
print(classification_report(z.actual_label,z.predicted_label,labels=classes,zero_division=0))
print('CSV consistency PASS; independent model/browser tests still required.')
